import React from "react";
import { View } from "react-native";
import Exercise4 from "./Exercise4";  // new import

export default function MyApp() {
    return (
        <View style={{ marginTop: 40, flex: 1 }}>
            <Exercise4 />  {/* show Exercise 4 */}
        </View>
    );
}
