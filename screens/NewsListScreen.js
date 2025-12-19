import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
    StyleSheet,
} from 'react-native';

const NewsListScreen = ({ navigation }) => {
    const newsData = [
        {
            id: '1',
            title: 'React Native выпустил новую версию',
            content: 'Господа, современная методология разработки обеспечивает актуальность глубокомысленных рассуждений. Как принято считать, интерактивные прототипы формируют глобальную экономическую сеть и при этом — призваны к ответу.',
            date: '15 мая 2025',
            author: 'Команда React Native'
        },
        {
            id: '2',
            title: 'Искусственный интеллект в мобильных приложениях',
            content: 'Господа, современная методология разработки обеспечивает актуальность глубокомысленных рассуждений. Как принято считать, интерактивные прототипы формируют глобальную экономическую сеть и при этом — призваны к ответу.',
            date: '14 мая 2025',
            author: 'Технологический обозреватель'
        },
        {
            id: '3',
            title: 'Лучшие практики навигации в React Native',
            content: 'Господа, современная методология разработки обеспечивает актуальность глубокомысленных рассуждений. Как принято считать, интерактивные прототипы формируют глобальную экономическую сеть и при этом — призваны к ответу.',
            date: '13 мая 2025',
            author: 'React Native Developer'
        },
        {
            id: '4',
            title: 'Создание кросс-платформенных приложений',
            content: 'Господа, современная методология разработки обеспечивает актуальность глубокомысленных рассуждений. Как принято считать, интерактивные прототипы формируют глобальную экономическую сеть и при этом — призваны к ответу.',
            date: '12 мая 2025',
            author: 'Mobile Architect'
        },
    ];
    const renderNewsItem = ({ item }) => (
        <TouchableOpacity
            style={StyleSheet.newsItem}
            onPress={() => navigation.navigate('NewsDetail', {
                id: item.id,
                title: item.title,
                content: item.content,
                date: item.date,
                author: item.author
            })}
        >
            <View style={styles.newsContent}>
                <Text style={styles.newsTitle}>{item.title}</Text>
                <Text style={styles.newsDate}>{item.date}</Text>
                <Text style={styles.newsAuthor}>{item.author}</Text>
            </View>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <FlatList
                data={newsData}
                renderItem={renderNewsItem}
                keyExtractor={item => item.id}
                ItemSeparatorComponent={() => <View style={styles.separator} />}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f0f0f0",
    },
    newsContent: {
        flex: 1,
        backgroundColor: "#fff",
        margin:6,
        padding:8,
        paddingLeft:14,
        borderRadius: 6,
        // Тень для iOS
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 6,
        // Тень для Android
        elevation: 5,
        },
    newsTitle: {
        fontsize: 15,
        fontWeight: '600',
        color: '#lalala',
        marginBottom: 4,
    },
    newsDate: {
        fontsize: 12,
        color: '#666',
        marginBottom: 4,
    },
    newsAuthor: {
        fontsize: 12,
        color: '#ffa500',
        fontWeight: '500',
    },
    separator: {
        height: 1,
        backgroundColor: '#f0f0f0',
    },
});

export default NewsListScreen;
