import { Provider } from 'react-redux';
import BookingList from './components/BookingList';
import Header from './components/Header';
import InputSection from './components/InputSection';
import store from "./redux/store";
import './styles.css';

function App() {
  return (
    <Provider store={store}>
      <Header />
      <InputSection />
      <BookingList/>
    </Provider>
  );
}

export default App;
