import React, { useState } from 'react';
import { useWindowDimensions, View } from 'react-native';
import { SceneMap, TabBar, TabView } from 'react-native-tab-view';
import FirstTab from './firstTab';
import SecondTab from './secondTab';
import { Ionicons } from '@expo/vector-icons';

export default function TabLayout() {
  const layout = useWindowDimensions();
  const [index, setIndex] = useState(0);

  const routes = [
    { key: 'first', title: 'First Tab', icon: 'home' },
    { key: 'second', title: 'Second Tab', icon: 'information-circle' },
  ];

  return (
    <View style={{flex:1}}>
        <TabView
        navigationState={{ index, routes }}
        renderScene={SceneMap({
            first: FirstTab,
            second: SecondTab,
        })}
        onIndexChange={setIndex}
        initialLayout={{ width: layout.width }}
        tabBarPosition="top"
        renderTabBar={(props) => (
            <TabBar
            {...(props as any)}
            showIcon  
            renderIcon={({ route }: any) => (
                <Ionicons
                    name={route.icon}
                    size={24}
                    color={ index === routes.findIndex(r => r.key === route.key)
                        ? 'green' : 'gray'
                    }
                />
            )}
            indicatorStyle={{ backgroundColor: 'green' }}
            style={{
                backgroundColor: 'black',
                borderTopWidth: 1,
                borderTopColor: '#ccc',
            }}
            
            />
            
        )}
        /> 
    </View>
  );
}
 