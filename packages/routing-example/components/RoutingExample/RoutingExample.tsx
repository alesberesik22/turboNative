import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter, usePathname, useSegments, Link } from 'expo-router';
import { styles } from './RoutingExample.styles';

export interface RoutingExampleProps {
  /**
   * Title to display on the home screen
   */
  title?: string;
}

const RoutingExample = ({ 
  title = 'Expo Router Example' 
}: RoutingExampleProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const segments = useSegments();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        
        <View style={styles.infoSection}>
          <Text style={styles.sectionTitle}>Current Route Info</Text>
          <Text style={styles.infoText}>Pathname: {pathname || '/'}</Text>
          <Text style={styles.infoText}>
            Segments: {segments.length > 0 ? segments.join(' → ') : 'root'}
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Navigation Methods</Text>
          
          <TouchableOpacity
            style={styles.button}
            onPress={() => router.push('/details')}
          >
            <Text style={styles.buttonText}>router.push('/details')</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.button}
            onPress={() => router.replace('/details')}
          >
            <Text style={styles.buttonText}>router.replace('/details')</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.button}
            onPress={() => router.back()}
          >
            <Text style={styles.buttonText}>router.back()</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.button}
            onPress={() => router.canGoBack() ? router.back() : null}
          >
            <Text style={styles.buttonText}>
              router.canGoBack() ? router.back() : null
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Link Component</Text>
          <Text style={styles.description}>
            The Link component provides declarative navigation:
          </Text>
          
          <Link href="/details" asChild>
            <TouchableOpacity style={styles.linkButton}>
              <Text style={styles.buttonText}>
                {'<Link href="/details">'}
              </Text>
            </TouchableOpacity>
          </Link>

          <Link href="/" asChild>
            <TouchableOpacity style={styles.linkButton}>
              <Text style={styles.buttonText}>
                {'<Link href="/">'}
              </Text>
            </TouchableOpacity>
          </Link>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Programmatic Navigation</Text>
          <Text style={styles.description}>
            Navigate with parameters:
          </Text>
          
          <TouchableOpacity
            style={styles.button}
            onPress={() => router.push({
              pathname: '/details',
              params: { id: '123', name: 'Example' }
            })}
          >
            <Text style={styles.buttonText}>
              router.push with params
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.noteSection}>
          <Text style={styles.noteTitle}>Expo Router Features:</Text>
          <Text style={styles.noteText}>
            • File-based routing with automatic deep linking
          </Text>
          <Text style={styles.noteText}>
            • Type-safe navigation with TypeScript
          </Text>
          <Text style={styles.noteText}>
            • Built-in support for web, iOS, and Android
          </Text>
          <Text style={styles.noteText}>
            • Automatic code splitting and lazy loading
          </Text>
        </View>
      </View>
    </ScrollView>
  );
};

export default RoutingExample;
