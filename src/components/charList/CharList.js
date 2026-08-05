import { Component } from 'react';
import ironMan from '../../resources/img/iron-man-the-avengers-robert-downey-junior-tony-wallpaper.jpg';
import { MarvelService } from '../../services/MarvelService';
import ErrorMessage from '../errorMessage/ErrorMessage';
import Spinner from '../spinner/Spinner';
import './charList.scss';

class CharList extends Component {
	state = {
		charList: [],
		loading: true,
		newCharsLoading: false,
		error: false,
		charsEnded: false
	};

	marvelService = new MarvelService();

	setChars = (loadedChars) => {
		this.setState(({ charList }) => ({
			charList: [...charList, ...loadedChars],
			loading: false,
			newCharsLoading: false,
			charsEnded: loadedChars.length < 9
		}));
	};

	setError = () => {
		this.setState({ loading: false, error: true });
	};

	setNewCharsLoading = () => {
		this.setState({ newCharsLoading: true, error: false });
	};

	getChars = (offset) => {
		this.setNewCharsLoading();

		this.marvelService
			.getAllCharacters(offset)
			.then(this.setChars)
			.catch(this.setError);
	};

	componentDidMount() {
		this.getChars();
	}

	render() {
		const { charList, loading, error, newCharsLoading, charsEnded } = this.state;
		const { changeCharId, charId } = this.props;

		const spiner = loading ? <Spinner /> : null;
		const errorMessage = error ? <ErrorMessage /> : null;

		const content =
			spiner ||
			errorMessage ||
			charList.map((char) => (
				<CharView
					key={char.id}
					char={char}
					onChaneId={changeCharId}
					charId={charId}
				/>
			));

		return (
			<div className="char__list">
				<ul className="char__grid">{content}</ul>
				{!charsEnded ? (
					<button
						className="button button__main button__long"
						onClick={() => this.getChars(charList.length)}
						disabled={newCharsLoading}
					>
						<div className="inner">load more</div>
					</button>
				) : (
					<p className="info">There is no more characteers...</p>
				)}
			</div>
		);
	}
}

const CharView = ({ char, onChaneId, charId }) => {
	let { name, thumbnail, id } = char;

	let className = 'char__item';

	if (id === charId) {
		className += ' char__item_selected';
	}

	if (
		thumbnail ===
		'https://www.wallpaperflare.com/static/264/707/824/iron-man-the-avengers-robert-downey-junior-tony-wallpaper.jpg'
	) {
		thumbnail = ironMan;
	}
	return (
		<li className={className} onClick={() => onChaneId(id)}>
			<img src={thumbnail} alt={name} />
			<div className="char__name">{name}</div>
		</li>
	);
};

export default CharList;
