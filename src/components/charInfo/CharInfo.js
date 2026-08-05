import { Component } from 'react';
import { MarvelService } from '../../services/MarvelService';
import ErrorMessage from '../errorMessage/ErrorMessage';
import Skeleton from '../skeleton/Skeleton';
import Spinner from '../spinner/Spinner';
import './charInfo.scss';

import ironMan from '../../resources/img/iron-man-the-avengers-robert-downey-junior-tony-wallpaper.jpg';

class CharInfo extends Component {
	state = {
		char: {},
		loading: false,
		error: false
	};

	marvelService = new MarvelService();

	setError = () => {
		this.setState({ loading: false, error: true });
	};

	setLoading = () => {
		this.setState({ loading: true, error: false });
	};

	setNewChar = (char) => {
		this.setState({ char, loading: false });
	};

	getCharacter = () => {
		const { charId } = this.props;

		if (!charId) return;
		this.setLoading();
		this.marvelService
			.getCharacter(charId)
			.then(this.setNewChar)
			.catch(this.setError);

		// this.foo.bar = 0 ОШИБКА для теста ErrorBoundary
	};

	componentDidMount() {
		this.getCharacter();
	}

	componentDidUpdate(rpevProps) {
		if (this.props.charId === rpevProps.charId) return;
		this.getCharacter();
	}

	componentDidCatch(err, info) {
		this.setError();
		console.log('err:', err);
		console.log('info:', info);
	}

	render() {
		const { char, loading, error } = this.state;
		const spiner = loading ? <Spinner /> : null;
		const errorMessage = error ? <ErrorMessage /> : null;
		const character = Object.keys(char).length ? <CharInfoView char={char} /> : null;

		const content = spiner || errorMessage || character || <Skeleton />;

		return <div className="char__info">{content}</div>;
	}
}

const CharInfoView = ({ char }) => {
	let { name, description, thumbnail, comics, homepage, wiki } = char;
	if (
		thumbnail ===
		'https://www.wallpaperflare.com/static/264/707/824/iron-man-the-avengers-robert-downey-junior-tony-wallpaper.jpg'
	) {
		thumbnail = ironMan;
	}
	return (
		<>
			<div className="char__basics">
				<img src={thumbnail} alt={name} />
				<div>
					<div className="char__info-name">{name}</div>
					<div className="char__btns">
						<a href={homepage} className="button button__main">
							<div className="inner">homepage</div>
						</a>
						<a href={wiki} className="button button__secondary">
							<div className="inner">Wiki</div>
						</a>
					</div>
				</div>
			</div>
			<div className="char__descr">{description}</div>
			<div className="char__comics">Comics:</div>
			<ul className="char__comics-list">
				{comics.map((item, i) => (
					<li key={i} className="char__comics-item">
						{item}
					</li>
				))}
			</ul>
		</>
	);
};

export default CharInfo;
