import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Alert,
  Pressable,
  Platform,
  UIManager,
} from "react-native";
import { theme } from "../theme";
import AntDesign from "@expo/vector-icons/AntDesign";
import Entypo from "@expo/vector-icons/Entypo";
import * as Animatable from 'react-native-animatable'
if (
  Platform.OS === 'android' &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}
type Props = {
  name: string;
  isCompleted?: boolean;
  onDelete: () => void;
  onTogglecomplete: () => void;
};
export default function Shoppinglistitem({
  name,
  isCompleted,
  onDelete,
  onTogglecomplete,
}: Props) {
  const handelDelete = () => {
    Alert.alert(
      `Are You Sure You Want To Delete ${name}?`,
      "it will be gone forever",
      [
        {
          text: "Yes",
          onPress: () => onDelete(),
          style: "destructive",
        },
        {
          text: "Cancel",
          style: "cancel",
        },
      ]
    );
  };
  return (
    <Animatable.View
    animation="fadeInLeft"
    duration={1000}
    delay={20}
   
    >
    <Pressable
      style={[
        styles.itemcontainer,
        isCompleted ? styles.completedContainer : undefined,
      ]}
      onPress={onTogglecomplete}
    >
      <View style={styles.row}>
        <Entypo
          name={isCompleted ? "check" : "circle"}
          size={24}
          color={isCompleted ? "lightgreen" : theme.colornamed }
        />
        <Text
          numberOfLines={1}
          style={[
            styles.textitem,
            isCompleted ? styles.textcompleted : undefined,
          ]}
        >
          {name}
        </Text>
      </View>
      
      <TouchableOpacity onPress={handelDelete} activeOpacity={0.8}>
        <AntDesign
          name="closecircle"
          size={24}
          color={isCompleted ? theme.colorGray : theme.colorRed}
        />
      </TouchableOpacity>
    </Pressable>
    </Animatable.View>
  );
}

const styles = StyleSheet.create({
  itemcontainer: {
    paddingHorizontal: 18,
    paddingVertical: 16,
    borderBottomColor: theme.colornamed,
    borderBottomWidth: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  completedContainer: {
    backgroundColor: theme.colorLightgrey,
    borderBottomColor: theme.colorLightgrey,
  },
  textitem: {
    fontSize: 18,
    fontWeight: "200",
    flex: 1,
  },
  textcompleted: {
    textDecorationLine: "line-through",
    textDecorationColor: theme.colorGray,
  },
  row: {
    flexDirection: "row",
    gap: 4,
    flex: 1,
  },
});
