export class MarvelService {
	_baseUrl = 'https://marvel-server-zeta.vercel.app';
	_apiKey = 'apikey=d4eecb0c66dedbfae4eab45d312fc1df';

	getResource = async (url) => {
		const response = await fetch(url);

		if (!response.ok) {
			throw new Error(`Could not fetch ${url}, status: ${response.status}`);
		}

		return await response.json();
	};

	getAllCharacters = async (offset = 0) => {
		const response = await this.getResource(
			`${this._baseUrl}/characters?limit=9&offset=${offset}&${this._apiKey}`
		);

		return response.data.results.map(this._transformChar);
	};
	getCharacter = async (id) => {
		const response = await this.getResource(
			`${this._baseUrl}/characters/${id}?${this._apiKey}`
		);
		return this._transformChar(response.data.results[0]);
	};

	_transformChar = ({ id, name, description, thumbnail, urls, comics }) => {
		return {
			id,
			name,
			description,
			thumbnail: `${thumbnail.path}.${thumbnail.extension}`,
			homepage: urls[0].url,
			wiki: urls[1].url,
			comics: comics.items
		};
	};
}

export default MarvelService;
