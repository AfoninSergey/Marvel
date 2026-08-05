import { Component } from 'react';
import AppHeader from '../appHeader/AppHeader';
import CharInfo from '../charInfo/CharInfo';
import CharList from '../charList/CharList';
import RandomChar from '../randomChar/RandomChar';

import decoration from '../../resources/img/vision.png';
import ErrorBoundary from '../errorBoundary/ErrorBoundary';

class App extends Component {
	state = { charId: null };

	changeCharId = (id) => {
		this.setState({ charId: id });
	};

	render() {
		const { charId } = this.state;
		return (
			<div className="app">
				<AppHeader />
				<main>
					<RandomChar />
					<div className="char__content">
						<CharList changeCharId={this.changeCharId} charId={charId} />
						<ErrorBoundary>
							<CharInfo charId={charId} />
						</ErrorBoundary>
					</div>
					<img className="bg-decoration" src={decoration} alt="vision" />
				</main>
			</div>
		);
	}
}

export default App;
