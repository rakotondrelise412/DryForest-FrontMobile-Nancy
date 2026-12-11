import React from "react";
import { StyleSheet, View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Drawer } from "expo-router/drawer";
import { useRouter } from "expo-router";
import Menu from "@/app/components/MonitoringHeader";
import { CustomDrawerContent } from "@/app/components/CustomDrawerContent";
import { SyncProvider, useSyncContext } from '@/src/contexts/SyncContext';

const LOGO = require("@/assets/img/Home Dry Forest.png");

function SuiviPepiniereContent() {
    const router = useRouter();
    const { isOnline, hasPending, isFirstSync, checkingSync } = useSyncContext();
    const showBanner = !checkingSync && isOnline && hasPending && !isFirstSync;

    return (
        <Drawer
            drawerContent={CustomDrawerContent}
            screenOptions={{
                header: (props) => {
                    const routeName = props.options?.title ?? props.route?.name ?? "Suivi pépinière";
                    const prettyTitle = routeName === "index" ? "Suivi pépinière" : routeName;
                    return (
                        <View>
                            <Menu
                                title={prettyTitle}
                                username="Utilisateur"
                                logo={LOGO}
                                onMenuPress={() => props.navigation.toggleDrawer()}
                            />
                            {showBanner && (
                                <TouchableOpacity
                                    style={bannerStyles.banner}
                                    onPress={() => router.push('/suivi-pepiniere/synchronization' as any)}
                                    activeOpacity={0.8}>
                                    <Ionicons name="sync-outline" size={14} color="#27500A" />
                                    <Text style={bannerStyles.text}>
                                        Données en attente · Appuyer pour synchroniser
                                    </Text>
                                    <Ionicons name="chevron-forward" size={14} color="#27500A" />
                                </TouchableOpacity>
                            )}
                        </View>
                    );
                },
                drawerStyle: styles.drawer,
                drawerActiveTintColor: "#fff",
                drawerInactiveTintColor: "#fff",
                drawerActiveBackgroundColor: "rgba(255, 255, 255, 0.2)",
                drawerInactiveBackgroundColor: "transparent",
            }}
        >
            <Drawer.Screen
                name="index"
                options={{
                    drawerLabel: "Home",
                    title: "Suivi pépinière",
                    drawerIcon: ({ color, size }) => <Ionicons name="home-outline" size={size} color={color} />,
                }}
            />
            <Drawer.Screen
                name="pointing"
                options={{
                    drawerLabel: "Pointage",
                    drawerIcon: ({ color, size }) => <Ionicons name="time-outline" size={size} color={color} />,
                }}
            />
            <Drawer.Screen
                name="task-execution"
                options={{
                    drawerLabel: "Tâche effectuée",
                    drawerIcon: ({ color, size }) => <Ionicons name="checkbox-outline" size={size} color={color} />,
                }}
            />
            <Drawer.Screen
                name="stock"
                options={{
                    drawerLabel: "Stock de graine",
                    drawerIcon: ({ color, size }) => <Ionicons name="leaf-outline" size={size} color={color} />,
                }}
            />
            <Drawer.Screen
                name="plot"
                options={{
                    drawerLabel: "Parcelle",
                    drawerIcon: ({ color, size }) => <Ionicons name="grid-outline" size={size} color={color} />,
                }}
            />
            <Drawer.Screen
                name="plotting"
                options={{
                    drawerLabel: "Semis",
                    drawerIcon: ({ color, size }) => <Ionicons name="flower-outline" size={size} color={color} />,
                }}
            />
            <Drawer.Screen
                name="germination"
                options={{
                    drawerLabel: "Germination",
                    drawerIcon: ({ color, size }) => <Ionicons name="sunny-outline" size={size} color={color} />,
                }}
            />
            <Drawer.Screen
                name="plant-death"
                options={{
                    drawerLabel: "Suivi de mort",
                    drawerIcon: ({ color, size }) => <Ionicons name="close-circle-outline" size={size} color={color} />,
                }}
            />
            <Drawer.Screen
                name="incident"
                options={{
                    drawerLabel: "Incident",
                    drawerIcon: ({ color, size }) => <Ionicons name="alert-circle-outline" size={size} color={color} />,
                }}
            />
            <Drawer.Screen
                name="observation"
                options={{
                    drawerLabel: "Observation",
                    drawerIcon: ({ color, size }) => <Ionicons name="eye-outline" size={size} color={color} />,
                }}
            />
            <Drawer.Screen
                name="synchronization"
                options={{
                    drawerLabel: "Synchronisation",
                    title: "Synchronisation",
                    drawerIcon: ({ color, size }) => <Ionicons name="sync-outline" size={size} color={color} />,
                }}
            />
        </Drawer>
    );
}

const styles = StyleSheet.create({
    drawer: {
        backgroundColor: "#C36922",
        width: 250,
    },
});

const bannerStyles = StyleSheet.create({
    banner: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#EAF3DE',
        paddingHorizontal: 14,
        paddingVertical: 9,
        borderBottomWidth: 1,
        borderBottomColor: '#C0DD97',
        gap: 8,
    },
    text: {
        flex: 1,
        fontSize: 12,
        color: '#27500A',
        fontWeight: '500',
    },
});

export default function SuiviPepiniereLayout() {
    return (
        <SyncProvider>
            <SuiviPepiniereContent />
        </SyncProvider>
    );
}