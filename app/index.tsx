import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  TextInput,
  View,
  FlatList,
  Text,
  LayoutAnimation,
  UIManager,
  Platform,
} from "react-native";
import { theme } from "../theme";
import Shoppinglistitem from "../components/Shoppinglistitem";
import { Link } from "expo-router";
import { getFromStorage, saveToStorage } from "../utils/storage";
import * as Animatable from "react-native-animatable"; // Import animatable
import * as Haptics from 'expo-haptics';
const storageKey = "shopping-list";

type ShoppingListItemType = {
  id: string;
  name: string;
  completedAttimestamp?: number;
  lastUpdatedTimestamp: number;
};

if (Platform.OS === "android") {
  if (UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
  }
}

export default function App() {
  const [value, setvalue] = useState("");
  const [shoppingList, setShoppingList] = useState<ShoppingListItemType[]>([]);

  useEffect(() => {
    const fetchInitial = async () => {
      const data = await getFromStorage(storageKey);
      if (data) {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setShoppingList(data);
      }
    };

    fetchInitial();
  }, []);

  const handelSubmit = () => {
    if (value) {
      const newShoppinglist = [
        {
          id: new Date().toTimeString(),
          name: value,
          lastUpdatedTimestamp: Date.now(),
        },
        ...shoppingList,
      ];
      LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
      setShoppingList(newShoppinglist);
      saveToStorage(storageKey, newShoppinglist);
      setvalue("");
    }
  };

  const Handledelete = (id: string) => {
    const newshoppingList = shoppingList.filter((item) => item.id !== id);
    saveToStorage(storageKey, newshoppingList);
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    setShoppingList(newshoppingList);
  };

  const handleToggleComplete = (id: string) => {
    const newshopingList = shoppingList.map((item) => {
      if (item.id === id) {
        if(item.completedAttimestamp){
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
        }
        else{
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        }
        return {
          ...item,
          completedAttimestamp: item.completedAttimestamp
            ? undefined
            : Date.now(),
        };
      }
      return item;
    });
    saveToStorage(storageKey, newshopingList);
    setShoppingList(newshopingList);
  };

  const animateItem = (isCompleted: boolean) => {
    return isCompleted ? "fadeInDown" : "fadeInUp";
  };

  return (
    <FlatList
      ListHeaderComponent={
        <TextInput
          placeholder="E.g. Coffee"
          style={styles.textInput}
          value={value}
          onChangeText={setvalue}
          returnKeyType="done"
          returnKeyLabel="done"
          onSubmitEditing={handelSubmit}
        />
      }
      data={orderShoppingList(shoppingList)}
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      stickyHeaderIndices={[0]}
      ListEmptyComponent={
        <View style={styles.listempty}>
          <Text style={styles.emptyText}>Your List is Empty</Text>
        </View>
      }
      renderItem={({ item }) => (
        <Animatable.View
          animation={animateItem(Boolean(item.completedAttimestamp))}
          duration={500} // Animation duration
        >
          <Shoppinglistitem
            name={item.name}
            onDelete={() => Handledelete(item.id)}
            onTogglecomplete={() => handleToggleComplete(item.id)}
            isCompleted={Boolean(item.completedAttimestamp)}
          />
        </Animatable.View>
      )}
    />
  );
}

function orderShoppingList(shoppingList: ShoppingListItemType[]) {
  return shoppingList.sort((item1, item2) => {
    if (item1.completedAttimestamp && item2.completedAttimestamp) {
      return item2.completedAttimestamp - item1.completedAttimestamp;
    }

    if (item1.completedAttimestamp && !item2.completedAttimestamp) {
      return 1;
    }

    if (!item1.completedAttimestamp && item2.completedAttimestamp) {
      return -1;
    }

    if (!item1.completedAttimestamp && !item2.completedAttimestamp) {
      return item2.lastUpdatedTimestamp - item1.lastUpdatedTimestamp;
    }

    return 0;
  });
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingVertical: 12,
  },
  contentContainer: {
    paddingTop: 24,
  },
  textInput: {
    paddingTop: 12,
    borderColor: theme.colorLightgrey,
    borderWidth: 2,
    padding: 12,
    marginHorizontal: 12,
    marginBottom: 12,
    fontSize: 18,
    borderRadius: 50,
    backgroundColor: theme.colotWhilte,
  },
  listempty: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    textAlign: "center",
    fontWeight: "200",
  },
});
