// Exercise 3E
import React from "react";
import { View, Text, StyleSheet } from "react-native";

const Exercise3E = () => {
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
        flexDirection: "column",
        backgroundColor: "#F5fcff",
        borderColor: "#0099AA",
        borderWidth: 5,

        // Try these one at a time
        // justifyContent: "flex-start",   // Top-aligned (default)
        // justifyContent: "flex-end",     // Bottom-aligned
        // justifyContent: "center",       // Centered vertically
        // justifyContent: "space-between",// Equal gaps top and bottom
        // justifyContent: "space-around", // Equal gaps all around
        // justifyContent: "space-evenly", // Perfectly even spacing
    },
    child: {
        height: 50,
        borderWidth: 2,
        justifyContent: "center",
    },
    childText: {
        textAlign: "center",
        fontSize: 24,
    },
});

export default Exercise3E;
