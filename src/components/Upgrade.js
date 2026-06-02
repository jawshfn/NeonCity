import { useDispatch, useSelector } from 'react-redux';
import { purchaseUpgrade } from '../redux/gameSlice';
import { formatNumber } from '../util/formatNumber';

function Upgrade({ id, cost }) {
  const dispatch = useDispatch();
  const currency = useSelector((state) => state.game.currency);
  const canPurchase = currency >= cost;

   const handlePurchase = () => {
    if (currency >= cost) {
      dispatch(purchaseUpgrade(id));
    }
  };

  return (
    <div className="upgrade">
      <button 
        className={`upgrade-button ${canPurchase ? '' : 'insufficient-funds'}`} 
        onClick={handlePurchase} 
        disabled={!canPurchase}
      >
        +1 ${formatNumber(cost)}
        </button>
    </div>
  );
}

export default Upgrade;
