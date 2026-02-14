import React from "react";
import { Pressable, View, Text, ScrollView, StyleSheet } from "react-native";

type Props = {
  tasks: { text: string; completed: boolean }[];
};

export default function ToDoList({ tasks }: Props) {
  return (
    <ScrollView>
      {tasks.map((task, index) => (
        <Pressable key={`${task.text}-${index}`}>
          <View style={[styles.task, task.completed && styles.completed]}>
            <Text style={styles.taskText}>{task.text}</Text>
          </View>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  task: {
    padding: 10,
    borderBottomWidth: 1,
    borderColor: "#ccc",
  },
  completed: {
    backgroundColor: "#e0e0e0",
  },
  taskText: {
    fontSize: 16,
  },
});
