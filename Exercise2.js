// Exercise 2
import React from "react";
import { View, Text, StyleSheet } from "react-native";

const Exercise2 = () => {
    return (
        <View style={{ marginTop: 30 }}>
            {/* Each green box is one section */}
            <View style={styles.greenBox}>
                <Text style={[styles.boxText, styles.title]}>Who We Are</Text>
            </View>

            <View style={styles.greenBox}>
                <Text style={styles.boxText}>Our People</Text>
            </View>

            <View style={styles.greenBox}>
                <Text style={styles.boxText}>Our Campus</Text>
            </View>
        </View>
    );
};

// define style objects once, outside of JSX
const styles = StyleSheet.create({
    greenBox: {
        width: 100,                // 100dp width
        height: 100,               // 100dp height
        marginTop: 30,             // 30dp spacing from previous item
        backgroundColor: "green",  // green fill
        borderWidth: 1,            // 1dp border line
        borderColor: "black",      // border color
        justifyContent: "center",  // vertically center text
    },
    boxText: {
        textAlign: "center",       // horizontally center text
        color: "white",            // white text color
    },
    title: {
        fontWeight: "bold",        // bold text for first box
    },
});

export default Exercise2;
