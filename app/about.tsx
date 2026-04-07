import { Text, Pressable} from "react-native";
import { useRouter } from "expo-router";
import Animated, { FadeIn, FadeOut, SlideInRight, SlideOutRight, ZoomIn, ZoomOut } from "react-native-reanimated";

export default function About() {
  const router = useRouter();
  
  return (

    <Animated.View 
      // entering={SlideInRight.duration(500)}
      // exiting={SlideOutRight.duration(500)}

      // entering={FadeIn.duration(500)}
      // exiting={FadeOut.duration(500)}

      entering={ZoomIn.duration(500)}
      exiting={ZoomOut.duration(500)}

      className="flex-1 items-center justify-center bg-red-300"
    >
      <Text className="text-white text-3xl mb-4">About</Text>

      {/* <Link href="/" asChild>
        <Pressable className="bg-red-600 p-4 rounded-md">
          <Text className="text-white text-center">Go to Home</Text>
        </Pressable>
      </Link> */}

      <Pressable className="bg-red-600 p-4 rounded-md" onPress={() => router.push('/')}>
        <Text className="text-white text-center">Go to Home</Text>
      </Pressable>

    </Animated.View>
  );
}