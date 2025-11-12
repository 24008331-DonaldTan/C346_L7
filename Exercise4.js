// Exercise 4
import React from "react";
import { View, Text, StyleSheet } from "react-native";

const Exercise4 = () => {
    return (
        <View style={styles.parent}>
            <View style={[styles.child, { backgroundColor: "skyblue" }]}>
                <Text style={styles.text}>Square 1</Text>
            </View>

            <View style={[styles.child, { backgroundColor: "mediumturquoise" }]}>
                <Text style={styles.text}>Square 2</Text>
            </View>

            <View style={[styles.child, { backgroundColor: "crimson" }]}>
                <Text style={styles.text}>Square 3</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    parent: {
        flex: 1,
        backgroundColor: "whitesmoke",
        marginTop: 30,

        // Center all children both vertically and horizontally
        justifyContent: "center",
        alignItems: "center",

        // Arrange children horizontally
        flexDirection: "row",
    },
    child: {
        width: 80,
        height: 80,
        marginHorizontal: 10, // space between squares
        justifyContent: "center", // vertical centering for text
    },
    text: {
        textAlign: "center", // horizontal centering for text
        color: "black",
        fontWeight: "bold",
    },
});

export default Exercise4;
