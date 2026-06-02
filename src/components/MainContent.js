import { Link, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Building from './Building';
import CurrencyDisplay from './CurrencyDisplay';
import '../styles/MainContent.css';


function MainApp() {
  const { buildings, upgrades } = useSelector((state) => state.game);
  const location = useLocation();

  return (
    <div>
      <h1>Neon City</h1>
      {location.pathname !== '/' && (
        <nav>
          <Link to="/game">Home</Link>
          <Link to="/achievements">Achievements</Link>
          <Link to="/managers">Managers</Link>
        </nav>
      )}
      <div className="currency-container">
        {location.pathname !== '/' && (
          <CurrencyDisplay />
        )}
      </div>
      <div className="game-container">
        {buildings.map((building) => (
          <div className="building-container" key={building.id}>
            <Building
              {...building}
              baseHarvestValue={building.harvestValue}
              upgrades={upgrades.filter(upgrade => upgrade.buildingId === building.id)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default MainApp;
