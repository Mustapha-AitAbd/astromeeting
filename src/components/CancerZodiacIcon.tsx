import { View } from "react-native"
import Svg, { Path } from "react-native-svg"

interface CancerZodiacIconProps {
  size?: number
  color?: string
}

export default function CancerZodiacIcon({ size = 24, color = "#FFFFFF" }: CancerZodiacIconProps) {
  return (
    <View style={{ width: size, height: size }}>
      <Svg viewBox="0 0 100 100" width={size} height={size}>
        <Path
          d="M25 35c-8 0-15 7-15 15s7 15 15 15c5 0 9-2 12-5 3 3 7 5 12 5 8 0 15-7 15-15s-7-15-15-15c-5 0-9 2-12 5-3-3-7-5-12-5zm0 6c5 0 9 4 9 9s-4 9-9 9-9-4-9-9 4-9 9-9zm24 0c5 0 9 4 9 9s-4 9-9 9-9-4-9-9 4-9 9-9z"
          fill={color}
        />
      </Svg>
    </View>
  )
}
