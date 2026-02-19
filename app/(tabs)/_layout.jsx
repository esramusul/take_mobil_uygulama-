import { Tabs } from 'expo-router';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

function TabBarIcon({ name, color, focused }) {
  return (
    <View style={[styles.iconContainer, focused && styles.iconContainerActive]}>
      <Ionicons name={name} size={22} color={focused ? '#fff' : 'rgba(255,255,255,0.6)'} />
    </View>
  );
}

function TabBarLabel({ label, focused }) {
  return (
    <Text style={[styles.tabLabel, focused && styles.tabLabelActive]}>
      {label}
    </Text>
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarBackground: () => (
          <LinearGradient
            colors={['#0a87c8', '#0870a8']}
            style={StyleSheet.absoluteFill}
          />
        ),
        tabBarActiveTintColor: '#fff',
        tabBarInactiveTintColor: 'rgba(255,255,255,0.5)',
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'ANA SAYFA',
          tabBarIcon: ({ focused }) => (
            <TabBarIcon name={focused ? 'home' : 'home-outline'} focused={focused} />
          ),
          tabBarLabel: ({ focused }) => <TabBarLabel label="ANA SAYFA" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="videolar"
        options={{
          title: 'VİDEOLAR',
          tabBarIcon: ({ focused }) => (
            <TabBarIcon name={focused ? 'play-circle' : 'play-circle-outline'} focused={focused} />
          ),
          tabBarLabel: ({ focused }) => <TabBarLabel label="VİDEOLAR" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="sss"
        options={{
          title: 'S.S.S',
          tabBarIcon: ({ focused }) => (
            <TabBarIcon name={focused ? 'help-circle' : 'help-circle-outline'} focused={focused} />
          ),
          tabBarLabel: ({ focused }) => <TabBarLabel label="S.S.S" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="iletisim"
        options={{
          title: 'İLETİŞİM',
          tabBarIcon: ({ focused }) => (
            <TabBarIcon name={focused ? 'call' : 'call-outline'} focused={focused} />
          ),
          tabBarLabel: ({ focused }) => <TabBarLabel label="İLETİŞİM" focused={focused} />,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    height: Platform.OS === 'ios' ? 80 : 65,
    borderTopWidth: 0,
    elevation: 0,
    shadowOpacity: 0,
    paddingBottom: Platform.OS === 'ios' ? 20 : 8,
    paddingTop: 8,
  },
  iconContainer: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
  },
  iconContainerActive: {
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  tabLabel: {
    fontSize: 9,
    fontWeight: '600',
    letterSpacing: 0.3,
    color: 'rgba(255,255,255,0.5)',
  },
  tabLabelActive: {
    color: '#fff',
  },
});
