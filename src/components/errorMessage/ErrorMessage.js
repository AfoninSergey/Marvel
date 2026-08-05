import errorImg from './error.gif';

const ErrorMessage = () => <img src={errorImg} style={{ display: 'block', width: "250px", height: "250px",objectFit: 'contain', margin: "0 auto"}} alt="Error"/>;

export default ErrorMessage