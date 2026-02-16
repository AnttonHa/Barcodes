import { StatusBar } from "expo-status-bar";
import { Button, StyleSheet, Text, View } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import { useState } from "react";

type BarcodeScanningResult = {
  data: string;
  type: string;
};

export default function App() {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState<boolean>(false);
  const [barcode, setBarcode] = useState<string>("");

  if (!permission) {
    return <View />;
  }
  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text>Kameran käyttöoikeus tarvitaan</Text>
        <Button title="Salli kamera" onPress={requestPermission} />
      </View>
    );
  }
  const handleBarcodeScanned = ({ data }: BarcodeScanningResult) => {
    setScanned(true);
    setBarcode(data);
  };

  return (
    <View style={styles.container}>
      <CameraView
        style={styles.camera}
        barcodeScannerSettings={{
          barcodeTypes: ["ean13"],
        }}
        onBarcodeScanned={scanned ? undefined : handleBarcodeScanned}
      />
      <View style={styles.overlay}>
        {barcode !== "" && <Text style={styles.barcodeText}>{barcode}</Text>}
        <Button
          title="SCAN AGAIN"
          onPress={() => {
            setScanned(false);
            setBarcode("");
          }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  camera: {
    flex: 1,
  },
  overlay: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    padding: 20,
    backgroundColor: "rgba(0,0,0,0.6)",
    alignItems: "center",
  },
  barcodeText: {
    color: "white",
    fontSize: 22,
    marginBottom: 12,
    fontWeight: "bold",
  },
});
