import {
    View,
    Text,
    ScrollView,
    SafeAreaView,
    TouchableOpacity,
    StyleSheet
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

const NewsDetailScreen = ({ route, navigation }) => {
    const { id, title, content, date, author } = route.params;

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView style={styles.content}>
                <View style={styles.articleHeader}>
                    <Text style={styles.title}>{title}</Text>
                    <View style={styles.metaInfo}>
                        <Text style={styles.date}>{date}</Text>
                        <Text style={styles.author}>Автор: {author}</Text>
                    </View>
                </View>

                <View style={styles.articleContent}>
                    <Text style={styles.contentText}>
                        {content || 'Здесь будет подробное содержание новости...'}
                    </Text>
                    <Text style={styles.contentText}>
                        {'\n'}В своём стремлении повысить качество жизни, они забывают, что экономическая повестка сегодняшнего дня говорит о возможностях инновационных методов управления процессами. Таким образом, внедрение современных методик способствует повышению качества позиций, занимаемых участниками в отношении поставленных задач. Принимая во внимание показатели успешности, высококачественный прототип будущего проекта обеспечивает широкому кругу (специалистов) участие в формировании укрепления моральных ценностей. Для современного мира постоянное информационно-пропагандистское обеспечение нашей деятельности представляет собой интересный эксперимент проверки позиций, занимаемых участниками в отношении поставленных задач. В своём стремлении повысить качество жизни, они забывают, что сложившаяся структура организации создаёт необходимость включения в производственный план целого ряда внеочередных мероприятий с учётом комплекса распределения внутренних резервов и ресурсов.
                    </Text>
                </View>

                <View style={styles.articleFooter}>
                    <Text style={styles.id}>ID статьи: {id}</Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    content: {
        flex: 1,
        backgroundColor: "#fff",
    },
    articleHeader: {
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#1a1a1a',
        marginBottom: 12,
        lineHeight: 28,
    },
    metaInfo: {
        marginTop: 8,
    },
    date: {
        fontSize: 14,
        color: '#666',
        marginBottom: 4,
    },
    author: {
        fontSize: 14,
        color: '#ffa500',
        fontWeight: '500',
    },
    articleContent: {
        padding: 16,
    },
    contentText: {
        fontSize: 16,
        lineHeight: 24,
        color: '#333',
        marginBottom: 16,
    },
    articleFooter: {
        padding: 16,
        borderTopWidth: 1,
        borderTopColor: '#f0f0f0',
        marginTop: 16,
    },
    id: {
        fontSize: 12,
        color: '#999',
        textAlign: 'center',
    },
});

export default NewsDetailScreen;