import { Link } from 'react-router-dom';
import { AppRoute } from '../../const';
import Header from '../../components/header/header';

function NotFound(): JSX.Element {
  return (
    <div>
      <Header />
      <main style={{ textAlign: 'center' }}>
        <h1>404</h1>
        <h2>Page not found</h2>
        <Link to={AppRoute.Home}>Return to home page</Link>
      </main>
    </div>
  );
}

export default NotFound;
