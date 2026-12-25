import { useState } from "react";
import { Button, FlatList, Text, TextInput, View } from "react-native";

type Item = { id: string; title: string };

export default function Index() {
  // State: when these change, the screen redraws
  const [text, setText] = useState("");
  const [items, setItems] = useState<Item[]>([]);

  const addItem = () => {
    const title = text.trim();
    if (!title) return; // ignore empty input
    setItems([...items, { id: Date.now().toString(), title }]);
    setText("");
  };

  const removeItem = (id: string) => {
    setItems(items.filter((item) => item.id !== id));
  };

  return (
    <View style={{ flex: 1, padding: 24, paddingTop: 64, gap: 12 }}>
      <Text style={{ fontSize: 28, fontWeight: "bold" }}>My List</Text>

      <TextInput
        value={text}
        onChangeText={setText}
        onSubmitEditing={addItem}
        placeholder="Type something"
        style={{ borderWidth: 1, borderRadius: 8, padding: 12 }}
      />
      <Button title="Add" onPress={addItem} />

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text>Nothing here yet.</Text>}
        renderItem={({ item }) => (
          <Text
            onPress={() => removeItem(item.id)}
            style={{ paddingVertical: 12, fontSize: 18 }}
          >
            {item.title}
          </Text>
        )}
      />
    </View>
  );
}
