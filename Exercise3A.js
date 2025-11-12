// Exercise 3A
import React from "react";
import { View, Text, StyleSheet } from "react-native";

const Exercise3A = () => {
    return (
        <View style={styles.Parent}>
            {/* Child 1 */}
            <View style={[styles.Child, { backgroundColor: "powderblue" }]}>
                <Text style={styles.childText}>Child One</Text>
            </View>

            {/* Child 2 */}
            <View style={[styles.Child, { backgroundColor: "skyblue" }]}>
                <Text style={styles.childText}>Child Two</Text>
            </View>

            {/* Child 3 */}
            <View style={[styles.Child, { backgroundColor: "steelblue" }]}>
                <Text style={styles.childText}>Child Three</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    // Parent container styles from the spec
    Parent: {
        marginTop: 30,
        flexDirection: "row",     // lay children horizontally
        backgroundColor: "#F5fcff",
        borderColor: "#0099AA",
        borderWidth: 5,
    },

    // Base child box style from the spec
    Child: {
        flex: 1,                  // make all three children share row space equally
        borderWidth: 2,
        justifyContent: "center", // vertical centering of the Text inside each child
    },

    // Text rules from the spec (applied to all three)
    childText: {
        textAlign: "center",      // horizontal centering
        fontSize: 24,
    },
});

export default Exercise3A;
