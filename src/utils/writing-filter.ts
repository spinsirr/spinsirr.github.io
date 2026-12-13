export function matchesWriting(topic: string, query: string, articleTopic: string, articleText: string) {
	return (topic === 'all' || topic === articleTopic) && articleText.toLowerCase().includes(query.trim().toLowerCase());
}
