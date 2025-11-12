// Exercise3B
import React from "react";
import { View, Text, StyleSheet } from "react-native";

const Exercise3B = () => {
    return (
        <View style={styles.parent}>
            <View style={[styles.child, { backgroundColor: "powderblue" }]}>
                <Text style={styles.childText}>Child One</Text>
            </View>

            <View style={[styles.child, { backgroundColor: "skyblue" }]}>
                <Text style={styles.childText}>Child Two</Text>
            </View>

            <View style={[styles.child, { backgroundColor: "steelblue" }]}>
                <Text style={styles.childText}>Child Three</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    parent: {
        flex: 1,
        // column is the default, but we list it to match the brief
        flexDirection: "column",
        backgroundColor: "#F5fcff",
        borderColor: "#0099AA",
        borderWidth: 5,
    },
    child: {
        flex: 1,                  // <-- equal vertical slices
        borderWidth: 2,
        justifyContent: "center", // vertical centering of the Text
    },
    childText: {
        textAlign: "center",      // horizontal centering
        fontSize: 24,
    },
});

export default Exercise3B;
