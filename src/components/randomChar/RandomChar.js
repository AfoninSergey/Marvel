import { Component } from 'react';
import ironMan from '../../resources/img/iron-man-the-avengers-robert-downey-junior-tony-wallpaper.jpg';
import mjolnir from '../../resources/img/mjolnir.png';

import { MarvelService } from '../../services/MarvelService';
import ErrorMessage from '../errorMessage/ErrorMessage';
import Spinner from '../spinner/Spinner';
import './randomChar.scss';

function getRandomId(max) {
	return Math.floor(Math.random() * max + 1);
}

class RandomChar extends Component {
	constructor(props) {
		super(props);

		this.state = {
			char: {},
			loading: true,
			error: false
		};

		this.marvelService = new MarvelService();
	}

	componentDidMount() {
		this.getRandomChar();
	}

	

	setError = () => {
		this.setState({ loading: false, error: true });
	};
	
	setNewChar = (char) => {
		this.setState({ char, loading: false });
	};

	getRandomChar = () => {
		this.setState({ loading: true, error: false });

		const id = getRandomId(22);
		this.marvelService.getCharacter(id).then(this.setNewChar).catch(this.setError);
	};

	render() {
		const { char, loading, error } = this.state;

		const spinner = loading ? <Spinner /> : null;
		const errorMessage = error ? <ErrorMessage /> : null;
		const content = spinner || errorMessage || <CharView char={char} />;

		return (
			<div className="randomchar">
				{content}
				<div className="randomchar__static">
					<p className="randomchar__title">
						Random character for today!
						<br />
						Do you want to get to know him better?
					</p>
					<p className="randomchar__title">Or choose another one</p>
					<button onClick={this.getRandomChar} className="button button__main">
						<div className="inner">try it</div>
					</button>
					<img src={mjolnir} alt="mjolnir" className="randomchar__decoration" />
				</div>
			</div>
		);
	}
}
const CharView = ({ char }) => {
	let { name, description, thumbnail, homepage, wiki } = char;
	if (
		thumbnail ===
		'https://www.wallpaperflare.com/static/264/707/824/iron-man-the-avengers-robert-downey-junior-tony-wallpaper.jpg'
	) {
		thumbnail = ironMan;
	}
	return (
		<div className="randomchar__block">
			<img src={thumbnail} alt={name} className="randomchar__img" />
			<div className="randomchar__info">
				<p className="randomchar__name">{name}</p>
				<p className="randomchar__descr">{description}</p>
				<div className="randomchar__btns">
					<a href={homepage} className="button button__main">
						<div className="inner">homepage</div>
					</a>
					<a href={wiki} className="button button__secondary">
						<div className="inner">Wiki</div>
					</a>
				</div>
			</div>
		</div>
	);
};

export default RandomChar;
