// Exercise 3D
import React from "react";
import { View, Text, StyleSheet } from "react-native";

const Exercise3D = () => {
    return (
        <View style={styles.parent}>
            <View style={[styles.child, { flex: 1, backgroundColor: "powderblue" }]}>
                <Text style={styles.childText}>Child One</Text>
            </View>

            <View style={[styles.child, { flex: 2, backgroundColor: "skyblue" }]}>
                <Text style={styles.childText}>Child Two</Text>
            </View>

            <View style={[styles.child, { flex: 3, backgroundColor: "steelblue" }]}>
                <Text style={styles.childText}>Child Three</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    parent: {
        flex: 1,
        flexDirection: "row",     // horizontal layout
        backgroundColor: "#F5fcff",
        borderColor: "#0099AA",
        borderWidth: 5,
    },
    child: {
        borderWidth: 2,
        justifyContent: "center", // vertical centering
    },
    childText: {
        textAlign: "center",
        fontSize: 24,
    },
});

export default Exercise3D;
