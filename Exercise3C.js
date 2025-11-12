// Exercise 3C
import React from "react";
import { View, Text, StyleSheet } from "react-native";

const Exercise3C = () => {
    return (
        <View style={styles.parent}>
            {/* Child One: capped width */}
            <View style={[styles.child, styles.childOne]}>
                <Text style={styles.childText}>Child One</Text>
            </View>

            {/* Child Two: normal */}
            <View style={[styles.child, styles.childTwo]}>
                <Text style={styles.childText}>Child Two</Text>
            </View>

            {/* Child Three: capped height */}
            <View style={[styles.child, styles.childThree]}>
                <Text style={styles.childText}>Child Three</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    parent: {
        flex: 1,
        flexDirection: "column",   // stack vertically
        backgroundColor: "#F5fcff",
        borderColor: "#0099AA",
        borderWidth: 5,
    },

    // Base child box: equal flex share, centered text
    child: {
        flex: 1,                   // equal slices by default
        borderWidth: 2,
        justifyContent: "center",  // vertical centering
    },

    childText: {
        textAlign: "center",       // horizontal centering
        fontSize: 24,
    },

    // Overrides per child
    childOne: {
        backgroundColor: "powderblue",
        maxWidth: 90,              // <-- requirement 1
        alignSelf: "flex-start",   // prevent "stretch" so maxWidth is visible
    },
    childTwo: {
        backgroundColor: "skyblue",
    },
    childThree: {
        backgroundColor: "steelblue",
        maxHeight: 120,            // <-- requirement 2
        // (optional) alignSelf: 'stretch' is default; maxHeight will still cap
    },
});

export default Exercise3C;
