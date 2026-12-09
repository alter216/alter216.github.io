import nodeLogger from 'astro/logger/node'

const emptyEventWarnings = new Set([
	'No files found matching "*.{md,mdx}" in directory "src/content/blog"',
	'The collection "blogs" does not exist or is empty. Please check your content config file for errors.',
])

export default function createLogger(options) {
	const logger = nodeLogger(options)
	return {
		write(event) {
			// The Events page and RSS feed support an empty collection.
			if (
				event.level !== 'warn' ||
				!emptyEventWarnings.has(event.message.replaceAll('\\', '/'))
			) {
				logger.write(event)
			}
		},
	}
}
