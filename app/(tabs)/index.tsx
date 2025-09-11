import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';

interface Movie {
  id: string;
  title: string;
  poster: string;
}

const movies: Movie[] = [
  { id: '1', title: 'The Shawshank Redemption', poster: 'https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg' },
  { id: '2', title: 'The Godfather', poster: 'https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg' },
  { id: '3', title: 'The Dark Knight', poster: 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg' },
  { id: '4', title: 'Pulp Fiction', poster: 'https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg' },
  { id: '5', title: 'Forrest Gump', poster: 'https://image.tmdb.org/t/p/w500/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg' },
  { id: '6', title: 'Inception', poster: 'https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg' },
];

export default function HomeScreen() {
  const router = useRouter();

  const renderMovie = ({ item }: { item: Movie }) => (
    <TouchableOpacity style={styles.movieItem} onPress={() => router.push(`/movie/${item.id}` as any)}>
      <Image source={{ uri: item.poster }} style={styles.poster} />
      <Text style={styles.title}>{item.title}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Popular Movies</Text>
      <FlatList
        data={movies}
        renderItem={renderMovie}
        keyExtractor={(item) => item.id}
        numColumns={2}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: '#000' },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 10, color: '#fff', textAlign: 'center' },
  movieItem: { flex: 1, margin: 5, alignItems: 'center' },
  poster: { width: 150, height: 225, borderRadius: 10 },
  title: { marginTop: 5, textAlign: 'center', color: '#fff' },
});
