import React from "react";
import { SafeAreaView, StyleSheet } from "react-native";
import ToDoList from "./ToDoList";
import ToDoForm from "./ToDoForm";

export default function CoursesIndex() {
  return (
    <SafeAreaView style={styles.container}>
      {/* Hard-coded ToDo list items */}
      <ToDoList />

      {/* Hard-coded form */}
      <ToDoForm />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
