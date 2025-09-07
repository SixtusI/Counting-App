import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Plus, Minus, RotateCcw, Zap } from 'lucide-react-native';

const { width } = Dimensions.get('window');

export default function CounterScreen() {
  const [count, setCount] = useState(0);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const countAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Initial load animation
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  useEffect(() => {
    // Animate count changes
    Animated.sequence([
      Animated.timing(countAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(countAnim, {
        toValue: 0,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start();

    // Pulse animation for significant milestones
    if (count % 10 === 0 && count !== 0) {
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.2,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [count]);

  const increment = () => {
    setCount(prev => prev + 1);
    animateButton();
  };

  const decrement = () => {
    setCount(prev => prev - 1);
    animateButton();
  };

  const reset = () => {
    setCount(0);
    // Rotation animation for reset
    Animated.timing(rotateAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start(() => {
      rotateAnim.setValue(0);
    });
  };

  const animateButton = () => {
    const buttonScale = new Animated.Value(1);
    Animated.sequence([
      Animated.timing(buttonScale, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(buttonScale, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const countScale = countAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.1],
  });

  const rotateInterpolate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const getCountColor = () => {
    if (count > 0) return '#10B981'; // Green
    if (count < 0) return '#EF4444'; // Red
    return '#3B82F6'; // Blue
  };

  const getCountEmoji = () => {
    if (count >= 100) return '🚀';
    if (count >= 50) return '🔥';
    if (count >= 20) return '⭐';
    if (count > 0) return '✨';
    if (count < 0) return '❄️';
    return '🎯';
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#667eea', '#764ba2']}
        style={styles.background}>
        
        <Animated.View
          style={[
            styles.content,
            {
              opacity: fadeAnim,
              transform: [{ scale: scaleAnim }],
            },
          ]}>
          
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Counter App</Text>
            <Text style={styles.subtitle}>Tap to count, hold to feel the magic</Text>
          </View>

          {/* Main Counter Display */}
          <View style={styles.counterContainer}>
            <Animated.View
              style={[
                styles.countDisplay,
                {
                  transform: [
                    { scale: Animated.multiply(countScale, pulseAnim) },
                  ],
                },
              ]}>
              <Text style={styles.emoji}>{getCountEmoji()}</Text>
              <Text style={[styles.countText, { color: getCountColor() }]}>
                {count}
              </Text>
              <Text style={styles.countLabel}>Current Count</Text>
            </Animated.View>
          </View>

          {/* Action Buttons */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={[styles.actionButton, styles.decrementButton]}
              onPress={decrement}
              activeOpacity={0.8}>
              <LinearGradient
                colors={['#EF4444', '#DC2626']}
                style={styles.buttonGradient}>
                <Minus size={28} color="#ffffff" strokeWidth={3} />
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.actionButton, styles.resetButton]}
              onPress={reset}
              activeOpacity={0.8}>
              <Animated.View
                style={[
                  styles.resetButtonContent,
                  {
                    transform: [{ rotate: rotateInterpolate }],
                  },
                ]}>
                <RotateCcw size={24} color="#64748B" strokeWidth={2.5} />
              </Animated.View>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.actionButton, styles.incrementButton]}
              onPress={increment}
              activeOpacity={0.8}>
              <LinearGradient
                colors={['#10B981', '#059669']}
                style={styles.buttonGradient}>
                <Plus size={28} color="#ffffff" strokeWidth={3} />
              </LinearGradient>
            </TouchableOpacity>
          </View>

          {/* Stats Section */}
          <View style={styles.statsSection}>
            <View style={styles.statCard}>
              <Zap size={20} color="#F59E0B" strokeWidth={2} />
              <Text style={styles.statValue}>{Math.abs(count)}</Text>
              <Text style={styles.statLabel}>Absolute Value</Text>
            </View>
            
            <View style={styles.statCard}>
              <Text style={styles.statValue}>{count % 2 === 0 ? 'Even' : 'Odd'}</Text>
              <Text style={styles.statLabel}>Number Type</Text>
            </View>
          </View>

          {/* Progress Indicator */}
          <View style={styles.progressContainer}>
            <Text style={styles.progressLabel}>Progress to 100</Text>
            <View style={styles.progressBar}>
              <Animated.View
                style={[
                  styles.progressFill,
                  {
                    width: `${Math.min(Math.max(count, 0), 100)}%`,
                  },
                ]}
              />
            </View>
            <Text style={styles.progressText}>{Math.min(Math.max(count, 0), 100)}%</Text>
          </View>
        </Animated.View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    flex: 1,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingVertical: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#ffffff',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    fontWeight: '400',
  },
  counterContainer: {
    alignItems: 'center',
    marginBottom: 50,
  },
  countDisplay: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 40,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 12,
    minWidth: width * 0.7,
  },
  emoji: {
    fontSize: 48,
    marginBottom: 16,
  },
  countText: {
    fontSize: 72,
    fontWeight: '900',
    marginBottom: 8,
    textAlign: 'center',
  },
  countLabel: {
    fontSize: 16,
    color: '#64748B',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 40,
    paddingHorizontal: 20,
  },
  actionButton: {
    width: 70,
    height: 70,
    borderRadius: 35,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  buttonGradient: {
    width: '100%',
    height: '100%',
    borderRadius: 35,
    alignItems: 'center',
    justifyContent: 'center',
  },
  decrementButton: {
    // Styles handled by gradient
  },
  incrementButton: {
    // Styles handled by gradient
  },
  resetButton: {
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  resetButtonContent: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  statsSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
    gap: 16,
  },
  statCard: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 6,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1e293b',
    marginTop: 8,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  progressContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 6,
  },
  progressLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 12,
    textAlign: 'center',
  },
  progressBar: {
    height: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#3B82F6',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    fontWeight: '500',
  },
});