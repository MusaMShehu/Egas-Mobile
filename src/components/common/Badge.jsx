import { View, Text } from 'react-native';

export function Badge({ count, color = 'primary' }) {
  if (!count || count === 0) return null;
  
  const colors = {
    primary: 'bg-primary',
    danger: 'bg-danger',
    warning: 'bg-warning',
    success: 'bg-success',
  };

  return (
    <View className={`${colors[color]} min-w-[20px] h-5 rounded-full items-center justify-center px-1.5`}>
      <Text className="text-white text-xs font-bold">
        {count > 99 ? '99+' : count}
      </Text>
    </View>
  );
}