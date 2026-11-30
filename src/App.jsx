import { BrowserRouter, Routes, Route, Link, useNavigate, Navigate, useParams, useSearchParams } from 'react-router-dom'
import { useContext, useState } from 'react'
import { ReportContext, ReportProvider } from './ReportContext'

// БАЗА СОТРУДНИКОВ
let USERS_DB = [
  { id: 1, role: 'dev', name: 'Главный Разработчик', email: 'dashkadianka@mail.ru', password: 'Matizikc1201' },
  { id: 2, role: 'admin', name: 'Наталья Валерьевна (Директор)', email: '89186518109@mail.ru', password: 'Karaseva1' },
  { id: 10, role: 'worker', name: 'Усачев Павел Александрович', email: 'prorabnof1@mail.ru', password: 'prorab67' },
  { id: 11, role: 'worker', name: 'Газарян Эрик Гарикович', email: 'prorabnof2@mail.ru', password: 'prorab67' },
  { id: 12, role: 'worker', name: 'Эргашев Дмитрий Махмудович', email: 'prorabnof3@mail.ru', password: 'prorab67' },
  { id: 1, role: 'dev', name: 'Главный Разработчик', email: 'dashkadianka@mail.ru', password: 'Matizikc1201' },
  { id: 2, role: 'admin', name: 'Наталья Валерьевна (Директор)', email: '89186518109@mail.ru', password: 'Karaseva1' },
  { id: 10, role: 'worker', name: 'Усачев Павел Александрович', email: 'prorabnof1@mail.ru', password: 'prorab67' },
  { id: 11, role: 'worker', name: 'Газарян Эрик Гарикович', email: 'prorabnof2@mail.ru', password: 'prorab67' },
  { id: 12, role: 'worker', name: 'Эргашев Дмитрий Махмудович', email: 'prorabnof3@mail.ru', password: 'prorab67' },
  
  // ТЕСТОВЫЙ КЛИЕНТ (ДЛЯ ПРОВЕРКИ ВХОДА)
  { id: 100, role: 'client', name: 'Иван Иванов', email: 'client1@mail.ru', password: '123', objectName: 'Дом в Анапе' }
];

// КЛИЕНТЫ (будут сохраняться в память браузера, но мы добавим им правильные ключи)
let CLIENTS_DB = [];

const STAGES = ['Подготовка', 'Участок', 'Фундамент', 'Коробка', 'Кровля', 'Фасад', 'Инженерия', 'Отделка', 'Приёмка'];
const STATUSES = ['Подготовка', 'В работе', 'Приостановлено', 'Завершено'];
const THEME = { bg: '#1a1a1a', cardBg: '#121212', text: '#ffffff', textGray: '#a0a0a0', gold: '#d4af37', border: '#333333' };
const inputStyle = { padding: '12px', borderRadius: '8px', border: `1px solid ${THEME.border}`, background: THEME.bg, color: THEME.text, width: '100%', boxSizing: 'border-box' };

const DEFAULT_HOUSES = [
  { id: 1, name: 'Ансар', area: '47,88 м²', price: '3 598 440 ₽' },
  { id: 2, name: 'Вьюга', area: '47,36 м²', price: '3 925 464 ₽' },
  { id: 3, name: 'NOF-1', area: '48,47 м²', price: '3 684 135 ₽' },
  { id: 4, name: 'Мини', area: '49,27 м²', price: '3 776 875 ₽' },
  { id: 5, name: 'Ассоль', area: '49,8 м²', price: '3 912 634 ₽' },
  { id: 6, name: 'Лотос', area: '51,9 м²', price: '4 001 890 ₽' },
  { id: 7, name: 'Компактный', area: '48 м²', price: 'Цена по запросу' },
  { id: 8, name: 'Уютный', area: '48 м²', price: 'Цена по запросу' },
  { id: 9, name: 'Просторный', area: '48 м²', price: 'Цена по запросу' },
  { id: 10, name: 'Семейный', area: '50 м²', price: 'Цена по запросу' },
  { id: 11, name: 'Светлый', area: '50 м²', price: 'Цена по запросу' },
  { id: 12, name: 'Изысканный', area: '52 м²', price: 'Цена по запросу' },
  { id: 13, name: 'Вместительный', area: '54 м²', price: 'Цена по запросу' },
  { id: 14, name: 'Оптимизированный', area: '58 м²', price: 'Цена по запросу' },
  { id: 15, name: 'Эффективный', area: '48 м²', price: 'Цена по запросу' },
  { id: 16, name: 'Элегантный', area: '61 м²', price: 'Цена по запросу' },
  { id: 17, name: 'Современный', area: '62 м²', price: 'Цена по запросу' },
  { id: 18, name: 'Солнечный', area: '63 м²', price: 'Цена по запросу' },
  { id: 19, name: 'Надежный', area: '66 м²', price: 'Цена по запросу' },
  { id: 20, name: 'Уникальный', area: '55 м²', price: 'Цена по запросу' },
];

const getHouses = () => JSON.parse(localStorage.getItem('nof_catalog')) || DEFAULT_HOUSES;
const saveHouses = (list) => localStorage.setItem('nof_catalog', JSON.stringify(list));

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    const cleanEmail = email.trim();
    const cleanPassword = password.trim();

    // Ищем сотрудника
    const user = USERS_DB.find(u => u.email === cleanEmail && u.password === cleanPassword);
    if (user) {
      localStorage.setItem('nof_role', user.role); localStorage.setItem('nof_name', user.name); localStorage.setItem('nof_email', user.email);
      navigate(`/${user.role}`); return;
    }

    // Ищем клиента в оперативной памяти (если он только что добавлен)
    const clientInMemory = CLIENTS_DB.find(c => c.email === cleanEmail && c.password === cleanPassword);
    if (clientInMemory) {
      localStorage.setItem('nof_role', 'client'); localStorage.setItem('nof_name', clientInMemory.name); localStorage.setItem('nof_email', clientInMemory.email); localStorage.setItem('nof_object', clientInMemory.objectName); localStorage.setItem('nof_clientId', clientInMemory.id);
      navigate('/client'); return;
    }

    // Ищем клиента в LocalStorage (если страница перезагрузилась)
    const savedClients = JSON.parse(localStorage.getItem('nof_clients')) || [];
    const clientInStorage = savedClients.find(c => c.email === cleanEmail && c.password === cleanPassword);
    if (clientInStorage) {
      localStorage.setItem('nof_role', 'client'); localStorage.setItem('nof_name', clientInStorage.name); localStorage.setItem('nof_email', clientInStorage.email); localStorage.setItem('nof_object', clientInStorage.objectName); localStorage.setItem('nof_clientId', clientInStorage.id);
      navigate('/client'); return;
    }

    alert('Неверный email или пароль.');
  };

  return (
    <div style={{ maxWidth: '400px', margin: '80px auto', padding: '40px', background: THEME.cardBg, borderRadius: '16px', border: `1px solid ${THEME.gold}`, color: THEME.text }}>
      <h2 style={{ textAlign: 'center', color: THEME.gold }}>Вход в систему</h2>
      <form onSubmit={handleLogin}>
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required style={{ ...inputStyle, marginBottom: '15px' }} />
        <input type="password" placeholder="Пароль" value={password} onChange={(e) => setPassword(e.target.value)} required style={{ ...inputStyle, marginBottom: '25px' }} />
        <button type="submit" style={{ width: '100%', padding: '14px', background: THEME.gold, color: '#000', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>Войти</button>
      </form>
    </div>
  )
}

function ClientDashboard() {
  const clientObject = localStorage.getItem('nof_object');
  const clientId = Number(localStorage.getItem('nof_clientId'));
  const clients = JSON.parse(localStorage.getItem('nof_clients')) || CLIENTS_DB;
  const currentClient = clients.find(c => c.id === clientId);
  return (
    <div style={{ color: THEME.text }}>
      <h2 style={{ color: THEME.gold }}>Мои объекты</h2>
      <Link to="/client/my-object" style={{ textDecoration: 'none' }}>
        <div style={{ background: THEME.cardBg, padding: '25px', borderRadius: '16px', marginTop: '20px', color: THEME.text, border: `1px solid ${THEME.border}`, borderLeft: `5px solid ${THEME.gold}` }}>
          <h3 style={{ margin: '0 0 10px 0' }}>{clientObject}</h3>
          <p style={{ margin: '0 0 5px 0', color: THEME.textGray }}>Статус: {currentClient?.status || 'В работе'}</p>
          <p style={{ margin: 0, color: THEME.gold }}>Нажмите, чтобы открыть отчёты</p>
        </div>
      </Link>
    </div>
  )
}

function ObjectDetail() {
  const { reports } = useContext(ReportContext);
  const clientObject = localStorage.getItem('nof_object');
  const clientId = Number(localStorage.getItem('nof_clientId'));
  const myReports = reports.filter(r => r.clientId === clientId);
  return (
    <div style={{ color: THEME.text }}>
      <Link to="/client" style={{ color: THEME.gold, textDecoration: 'none' }}>&larr; Назад</Link>
      <h2 style={{ color: THEME.gold }}>{clientObject}</h2>
      <div style={{ background: THEME.cardBg, padding: '25px', borderRadius: '16px', marginTop: '20px', border: `1px solid ${THEME.border}` }}>
        <h3 style={{ color: THEME.gold }}>Лента отчётов</h3>
        {myReports.length === 0 ? <p style={{ color: THEME.textGray }}>Отчётов пока нет.</p> : myReports.map((r) => (
          <div key={r.id} style={{ borderBottom: `1px solid ${THEME.border}`, paddingBottom: '15px', marginBottom: '15px' }}>
            <p style={{ fontSize: '14px', color: THEME.textGray }}>{r.date} | Этап: {r.stage}</p>
            <p>{r.text}</p>
            {r.photo && <img src={r.photo} alt="Фото" style={{ maxWidth: '100%', borderRadius: '8px', marginTop: '10px' }} />}
          </div>
        ))}
      </div>
    </div>
  )
}

function CreateReport() {
  const navigate = useNavigate();
  const { addReport } = useContext(ReportContext);
  const [searchParams] = useSearchParams();
  const clientId = Number(searchParams.get('clientId'));
  const savedClients = JSON.parse(localStorage.getItem('nof_clients')) || [];
  const client = [...savedClients, ...CLIENTS_DB].find(c => c.id === clientId);
  const workerEmail = localStorage.getItem('nof_email');
  const worker = USERS_DB.find(u => u.email === workerEmail);
  const [text, setText] = useState('');
  const [stage, setStage] = useState(STAGES[4]);
  const [photo, setPhoto] = useState(null);

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) { const reader = new FileReader(); reader.onloadend = () => setPhoto(reader.result); reader.readAsDataURL(file); }
  };

  const handleSubmit = () => {
    if (!text.trim()) return alert('Напишите текст отчёта!');
    addReport({ id: Date.now(), date: new Date().toLocaleDateString('ru-RU'), text, stage, photo, clientId, workerId: worker?.id });
    alert('Отчёт сохранён!'); navigate('/worker');
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', background: THEME.cardBg, padding: '30px', borderRadius: '16px', color: THEME.text, border: `1px solid ${THEME.border}` }}>
      <h2 style={{ color: THEME.gold }}>Новый отчёт</h2>
      <p style={{ color: THEME.textGray }}>Объект: <strong style={{color: THEME.text}}>{client?.objectName}</strong></p>
      <select value={stage} onChange={(e) => setStage(e.target.value)} style={{ ...inputStyle, marginBottom: '15px' }}>
        {STAGES.map(s => <option key={s} value={s}>{s}</option>)}
      </select>
      <textarea rows="4" value={text} onChange={(e) => setText(e.target.value)} style={{ ...inputStyle, marginBottom: '15px' }} placeholder="Что выполнено?"></textarea>
      <div style={{ marginBottom: '20px', padding: '15px', border: `1px dashed ${THEME.gold}`, borderRadius: '8px', textAlign: 'center' }}>
        <input type="file" accept="image/*" onChange={handlePhotoUpload} />
        {photo && <p style={{ color: THEME.gold, margin: '10px 0 0 0' }}>✓ Файл прикреплен</p>}
      </div>
      <button onClick={handleSubmit} style={{ width: '100%', padding: '15px', background: THEME.gold, color: '#000', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>Отправить отчёт</button>
    </div>
  )
}

function WorkerDashboard() {
  const workerEmail = localStorage.getItem('nof_email');
  const worker = USERS_DB.find(u => u.email === workerEmail);
  const savedClients = JSON.parse(localStorage.getItem('nof_clients')) || [];
  const allClients = [...savedClients, ...CLIENTS_DB];
  const clients = allClients.filter(c => String(c.workerId) === String(worker?.id));

  return (
    <div style={{ color: THEME.text }}>
      <h2 style={{ color: THEME.gold }}>Рабочая панель — {worker?.name}</h2>
      {clients.length === 0 && <p style={{ color: THEME.textGray }}>У вас пока нет назначенных клиентов.</p>}
      {clients.map(c => (
        <div key={c.id} style={{ background: THEME.cardBg, padding: '25px', borderRadius: '16px', marginTop: '20px', border: `1px solid ${THEME.border}`, borderLeft: `5px solid ${THEME.gold}` }}>
          <h4 style={{ margin: '0 0 8px 0' }}>{c.objectName}</h4>
          <p style={{ margin: '0 0 5px 0', color: THEME.textGray }}>Клиент: {c.name}</p>
          <p style={{ margin: '0 0 15px 0', fontSize: '14px' }}><strong style={{ color: THEME.gold }}>Статус:</strong> {c.status || 'В работе'}</p>
          <button onClick={() => window.location.href = `/worker/create-report?clientId=${c.id}`} style={{ background: THEME.gold, color: '#000', border: 'none', padding: '12px 20px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>Загрузить отчёт</button>
        </div>
      ))}
    </div>
  )
}

function AdminDashboard() {
  const [clients, setClients] = useState(() => JSON.parse(localStorage.getItem('nof_clients')) || []);
  const [newClient, setNewClient] = useState({ name: '', email: '', password: '', objectName: '', workerId: '10' });

  const handleAddClient = (e) => {
    e.preventDefault();
    if (!newClient.name || !newClient.email || !newClient.password || !newClient.objectName) return alert('Заполните все поля!');
    
    const clientToAdd = { ...newClient, workerId: Number(newClient.workerId), id: Date.now(), status: 'Подготовка' };
    const updated = [...clients, clientToAdd];
    
    // Создаем массив и для LocalStorage, и для памяти
    CLIENTS_DB.push(clientToAdd);
    localStorage.setItem('nof_clients', JSON.stringify(updated));
    
    setClients(updated); 
    alert(`Клиент ${newClient.name} успешно добавлен!`);
    setNewClient({ name: '', email: '', password: '', objectName: '', workerId: '10' });
  };

  return (
    <div style={{ color: THEME.text }}>
      <h2 style={{ color: THEME.gold }}>Панель управления</h2>
      <div style={{ background: THEME.cardBg, padding: '25px', borderRadius: '16px', maxWidth: '500px', border: `1px solid ${THEME.border}`, marginBottom: '30px' }}>
        <h3 style={{ color: THEME.gold }}>Добавить клиента</h3>
        <form onSubmit={handleAddClient} style={{ display: 'grid', gap: '15px' }}>
          <input type="text" placeholder="ФИО" value={newClient.name} onChange={e => setNewClient({...newClient, name: e.target.value})} style={inputStyle} />
          <input type="email" placeholder="Email" value={newClient.email} onChange={e => setNewClient({...newClient, email: e.target.value})} style={inputStyle} />
          <input type="text" placeholder="Пароль" value={newClient.password} onChange={e => setNewClient({...newClient, password: e.target.value})} style={inputStyle} />
          <input type="text" placeholder="Объект" value={newClient.objectName} onChange={e => setNewClient({...newClient, objectName: e.target.value})} style={inputStyle} />
          <select value={newClient.workerId} onChange={e => setNewClient({...newClient, workerId: e.target.value})} style={inputStyle}>
            <option value="10">Усачев Павел</option><option value="11">Газарян Эрик</option><option value="12">Эргашев Дмитрий</option>
          </select>
          <button type="submit" style={{ padding: '14px', background: THEME.gold, color: '#000', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>Создать доступ</button>
        </form>
      </div>
    </div>
  )
}

function AdminObjects() {
  const { reports } = useContext(ReportContext);
  const savedClients = JSON.parse(localStorage.getItem('nof_clients')) || [];
  const allClients = [...savedClients, ...CLIENTS_DB];
  return (
    <div style={{ color: THEME.text }}>
      <h2 style={{ color: THEME.gold }}>Все объекты компании</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginTop: '20px' }}>
        {allClients.map(c => {
          const worker = USERS_DB.find(u => u.id === c.workerId);
          const clientReports = reports.filter(r => r.clientId === c.id);
          return (
            <div key={c.id} style={{ background: THEME.cardBg, padding: '25px', borderRadius: '16px', border: `1px solid ${THEME.border}`, borderLeft: `5px solid ${THEME.gold}` }}>
              <h4 style={{ color: THEME.gold, margin: '0 0 10px 0' }}>{c.objectName}</h4>
              <p style={{ margin: '0 0 5px 0', color: THEME.textGray }}>Клиент: {c.name}</p>
              <p style={{ margin: '0 0 15px 0', color: THEME.textGray }}>Прораб: {worker?.name}</p>
              <Link to={`/admin/object/${c.id}`} style={{ color: THEME.gold, border: `1px solid ${THEME.gold}`, padding: '8px 15px', borderRadius: '8px', textDecoration: 'none' }}>Отчёты ({clientReports.length})</Link>
            </div>
          );
        })}
      </div>
    </div>
  )
}

function AdminObjectDetail() {
  const { id } = useParams();
  const savedClients = JSON.parse(localStorage.getItem('nof_clients')) || [];
  const allClients = [...savedClients, ...CLIENTS_DB];
  const client = allClients.find(c => String(c.id) === String(id));
  const { reports } = useContext(ReportContext);
  const myReports = reports.filter(r => r.clientId === Number(id));
  if (!client) return <div style={{ color: THEME.text }}>Не найдено</div>;
  return (
    <div style={{ color: THEME.text }}>
      <Link to="/admin/objects" style={{ color: THEME.gold }}>&larr; Назад</Link>
      <h2 style={{ color: THEME.gold }}>{client.objectName}</h2>
      {myReports.map(r => (
        <div key={r.id} style={{ background: THEME.cardBg, padding: '20px', marginTop: '15px', borderRadius: '8px' }}>
          <p style={{ color: THEME.textGray }}>{r.date} | {r.stage}</p>
          <p>{r.text}</p>
          {r.photo && <img src={r.photo} style={{ maxWidth: '100%', borderRadius: '8px' }} />}
        </div>
      ))}
    </div>
  )
}

function AdminCalls() {
  const calls = JSON.parse(localStorage.getItem('nof_calls')) || [];
  return (
    <div style={{ color: THEME.text }}>
      <h2 style={{ color: THEME.gold }}>Заявки на звонок</h2>
      {calls.length === 0 ? <p>Заявок пока нет.</p> : calls.map(call => (
        <div key={call.id} style={{ background: THEME.cardBg, padding: '20px', borderRadius: '16px', border: `1px solid ${THEME.gold}`, marginTop: '15px' }}>
          <h4 style={{ color: THEME.gold, margin: '0 0 10px 0' }}>{call.name}</h4>
          <p>{call.phone}</p>
        </div>
      ))}
    </div>
  )
}

function AdminCatalogManage() {
  const [houses, setHouses] = useState(getHouses());
  const handleSave = () => { saveHouses(houses); alert('Сохранено!'); };
  return (
    <div style={{ color: THEME.text }}>
      <h2 style={{ color: THEME.gold }}>Управление каталогом</h2>
      <button onClick={handleSave} style={{ background: THEME.gold, color: '#000', padding: '10px 20px', borderRadius: '8px', fontWeight: 'bold', border: 'none', cursor: 'pointer', marginBottom: '20px' }}>Сохранить</button>
      {houses.map(h => (
        <div key={h.id} style={{ background: THEME.cardBg, padding: '20px', marginBottom: '10px', borderRadius: '8px' }}>
          <input value={h.name} onChange={e => setHouses(houses.map(x => x.id === h.id ? {...x, name: e.target.value} : x))} style={{ ...inputStyle, marginBottom: '5px' }} />
          <input value={h.price} onChange={e => setHouses(houses.map(x => x.id === h.id ? {...x, price: e.target.value} : x))} style={inputStyle} />
        </div>
      ))}
    </div>
  )
}

function Catalog() {
  const houses = getHouses();
  return (
    <div style={{ color: THEME.text }}>
      <h2 style={{ color: THEME.gold }}>Каталог домов</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginTop: '20px' }}>
        {houses.map(house => (
          <div key={house.id} style={{ background: THEME.cardBg, padding: '20px', borderRadius: '16px', border: `1px solid ${THEME.gold}` }}>
            <h3 style={{ color: THEME.gold, marginTop: 0, marginBottom: '10px' }}>{house.name}</h3>
            <p style={{ color: THEME.textGray, margin: '0 0 5px 0' }}>Площадь: {house.area}</p>
            <p style={{ color: THEME.gold, margin: 0, fontWeight: 'bold' }}>{house.price}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function App() {
  const [role, setRole] = useState(() => localStorage.getItem('nof_role') || null);
  const handleLogout = () => { localStorage.clear(); window.location.href = '/'; };

  return (
    <ReportProvider>
      <BrowserRouter>
        <div style={{ padding: '20px', maxWidth: '1100px', margin: '0 auto', minHeight: '100vh', backgroundImage: 'url("/background.jpg")', backgroundSize: 'cover', backgroundAttachment: 'fixed', color: THEME.text }}>
          
          <div style={{ background: 'rgba(0,0,0,0.8)', padding: '15px 20px', borderRadius: '12px', marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: `1px solid ${THEME.border}` }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <h1 style={{ color: THEME.gold, margin: 0, fontFamily: 'Playfair Display, serif', fontSize: '28px' }}>NOF-СТРОИТЕЛЬСТВО</h1>
              <div style={{ fontSize: '12px', color: THEME.textGray, marginTop: '10px' }}>КАЖДЫЙ ДОМ - ЭТО НОВОЕ НАЧАЛО!</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '30px' }}>
              <div style={{ textAlign: 'right', fontSize: '14px', color: THEME.textGray }}>
                <div>Анапа • Краснодарский край • Крым • ЛНР • ДНР</div>
                <div style={{ color: THEME.gold, fontWeight: 'bold', fontSize: '16px', marginTop: '5px' }}>+7 (918) 029-76-76</div>
              </div>
              <button onClick={() => {
                const name = prompt('Введите ваше имя:');
                if (!name) return;
                const phone = prompt('Введите ваш номер телефона:');
                if (!phone) return;
                const existing = JSON.parse(localStorage.getItem('nof_calls')) || [];
                localStorage.setItem('nof_calls', JSON.stringify([...existing, { id: Date.now(), name, phone, date: new Date().toLocaleString('ru-RU') }]));
                alert('Спасибо! Мы вам перезвоним.');
              }} style={{ background: THEME.gold, color: '#000', border: 'none', padding: '10px 20px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>Заказать звонок</button>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '20px' }}>
            {role && <button onClick={handleLogout} style={{ background: 'transparent', color: THEME.gold, border: `1px solid ${THEME.gold}`, padding: '10px 20px', borderRadius: '8px', cursor: 'pointer' }}>Выйти</button>}
          </div>

          {role && (
            <nav style={{ display: 'flex', gap: '10px', marginBottom: '30px', flexWrap: 'wrap' }}>
              {role === 'admin' && (
                <>
                  <Link to="/admin" style={{ color: '#000', background: THEME.gold, padding: '10px 15px', borderRadius: '8px', textDecoration: 'none' }}>Клиенты и статусы</Link>
                  <Link to="/admin/objects" style={{ color: THEME.gold, border: `1px solid ${THEME.gold}`, padding: '10px 15px', borderRadius: '8px', textDecoration: 'none' }}>Все объекты</Link>
                  <Link to="/admin/catalog" style={{ color: THEME.gold, border: `1px solid ${THEME.gold}`, padding: '10px 15px', borderRadius: '8px', textDecoration: 'none' }}>Редактор каталога</Link>
                  <Link to="/admin/calls" style={{ color: THEME.gold, border: `1px solid ${THEME.gold}`, padding: '10px 15px', borderRadius: '8px', textDecoration: 'none' }}>Заявки на звонок</Link>
                </>
              )}
              {role === 'client' && (<Link to="/client" style={{ color: '#000', background: THEME.gold, padding: '10px 15px', borderRadius: '8px', textDecoration: 'none' }}>Мои объекты</Link>)}
              {role === 'worker' && (<Link to="/worker" style={{ color: '#000', background: THEME.gold, padding: '10px 15px', borderRadius: '8px', textDecoration: 'none' }}>Мои клиенты</Link>)}
              <Link to="/catalog" style={{ color: THEME.gold, border: `1px solid ${THEME.gold}`, padding: '10px 15px', borderRadius: '8px', textDecoration: 'none' }}>Каталог</Link>
            </nav>
          )}

          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/client" element={<ClientDashboard />} />
            <Route path="/client/my-object" element={<ObjectDetail />} />
            <Route path="/worker" element={<WorkerDashboard />} />
            <Route path="/worker/create-report" element={<CreateReport />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/objects" element={<AdminObjects />} />
            <Route path="/admin/object/:id" element={<AdminObjectDetail />} />
            <Route path="/admin/catalog" element={<AdminCatalogManage />} />
            <Route path="/admin/calls" element={<AdminCalls />} />
            <Route path="/catalog" element={<Catalog />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      </BrowserRouter>
    </ReportProvider>
  )
}

export default App