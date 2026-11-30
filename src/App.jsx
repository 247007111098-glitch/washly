import { useState } from 'react'
import './App.css'

const outletData = [
  { id: 1, name: 'Washly Siliwangi', address: 'Jl. Siliwangi, Tasikmalaya', distance: '0,8 km' },
  { id: 2, name: 'Washly Cihideung', address: 'Jl. Cihideung, Tasikmalaya', distance: '1,5 km' },
  { id: 3, name: 'Washly Nagarawangi', address: 'Jl. Nagarawangi, Tasikmalaya', distance: '2,1 km' },
]

const machineData = [
  { id: 'W-01', type: 'Mesin Cuci', capacity: '10 kg', available: true },
  { id: 'W-02', type: 'Mesin Cuci', capacity: '10 kg', available: false },
  { id: 'W-03', type: 'Mesin Cuci', capacity: '15 kg', available: true },
  { id: 'D-01', type: 'Mesin Pengering', capacity: '10 kg', available: true },
  { id: 'D-02', type: 'Mesin Pengering', capacity: '10 kg', available: false },
]

const rates = { Reguler: 7000, Express: 11000, 'Kilat Super': 16000 }

function App() {
  const [page, setPage] = useState('login')
  const [tab, setTab] = useState('Beranda')
  const [user, setUser] = useState({ name: 'Nadia', email: '' })
  const [balance, setBalance] = useState(85000)
  const [points, setPoints] = useState(450)
  const [orders, setOrders] = useState([
    {
      id: 'WSH-9821',
      service: 'Kiloan Reguler',
      detail: '3 Kg · Lavender',
      status: 'Sedang Dicuci',
      price: 21000,
      type: 'Antar-Jemput',
    },
  ])
  const [address, setAddress] = useState('Kost Putri Melati, Siliwangi - Tasikmalaya')
  const [pickupNote, setPickupNote] = useState('')
  const [date, setDate] = useState('Hari Ini')
  const [slot, setSlot] = useState('11:00–13:00')
  const [service, setService] = useState('Reguler')
  const [weight, setWeight] = useState(3)
  const [items, setItems] = useState({})
  const [scent, setScent] = useState('Lavender')
  const [itemNote, setItemNote] = useState('')
  const [outlet, setOutlet] = useState(outletData[0])
  const [machine, setMachine] = useState(null)
  const [machineDuration, setMachineDuration] = useState(40)
  const [topUp, setTopUp] = useState(50000)
  const [voucher, setVoucher] = useState('Washly10')
  const [rating, setRating] = useState(5)
  const [reviewText, setReviewText] = useState('')
  const [complaint, setComplaint] = useState('')
  const [message, setMessage] = useState('')
  const [orderFilter, setOrderFilter] = useState('Semua')

  const go = (next) => {
  setPage(next)

  const tabByPage = {
    home: 'Beranda',
    orders: 'Pesanan',
    notifications: 'Notif',
    profile: 'Akun',
  }

  if (tabByPage[next]) {
    setTab(tabByPage[next])
  }
}

  const goTab = (name) => {
    setTab(name)
    const destinations = {
      Beranda: 'home',
      Pesanan: 'orders',
      Notif: 'notifications',
      Akun: 'profile',
    }
    go(destinations[name])
  }

  const createOrder = (order) => {
    const newOrder = {
      id: 'WSH-' + Math.floor(10000 + Math.random() * 89999),
      status: 'Menunggu Konfirmasi',
      type: 'Antar-Jemput',
      ...order,
    }
    setOrders((old) => [newOrder, ...old])
    setMessage('Pesanan berhasil dibuat!')
    go('success')
  }

  const currentRate = rates[service]
  const totalLaundry = weight * currentRate

  return (
    <div className="shell">
      <div className="phone">
        {page === 'home' && <Home user={user} balance={balance} points={points} orders={orders} go={go} />}
        {page === 'login' && <Login go={go} user={user} setUser={setUser} />}
        {page === 'register' && <Register go={go} user={user} setUser={setUser} />}
        {page === 'pickup' && <Pickup go={go} address={address} setAddress={setAddress} note={pickupNote} setNote={setPickupNote} date={date} setDate={setDate} slot={slot} setSlot={setSlot} service={service} setService={setService} />}
        {page === 'items' && <Items go={go} weight={weight} setWeight={setWeight} items={items} setItems={setItems} scent={scent} setScent={setScent} note={itemNote} setNote={setItemNote} total={totalLaundry} />}
        {page === 'pickup-payment' && <PickupPayment go={go} balance={balance} setBalance={setBalance} weight={weight} service={service} rate={currentRate} scent={scent} date={date} slot={slot} address={address} createOrder={createOrder} />}
        {page === 'outlets' && <Outlets go={go} setOutlet={setOutlet} />}
        {page === 'outlet-detail' && <OutletDetail go={go} outlet={outlet} setMachine={setMachine} />}
        {page === 'machine' && <MachinePage go={go} machine={machine} outlet={outlet} duration={machineDuration} setDuration={setMachineDuration} />}
        {page === 'machine-payment' && <MachinePayment go={go} machine={machine} outlet={outlet} duration={machineDuration} balance={balance} setBalance={setBalance} createOrder={createOrder} />}
        {page === 'orders' && <Orders go={go} orders={orders} filter={orderFilter} setFilter={setOrderFilter} />}
        {page === 'order-detail' && <OrderDetail go={go} order={orders[0]} />}
        {page === 'tracking' && <Tracking go={go} order={orders[0]} />}
        {page === 'wallet' && <Wallet go={go} balance={balance} points={points} topUp={topUp} setTopUp={setTopUp} setBalance={setBalance} />}
        {page === 'voucher' && <Voucher go={go} voucher={voucher} setVoucher={setVoucher} />}
        {page === 'history' && <History go={go} orders={orders} />}
        {page === 'notifications' && <Notifications go={go} orders={orders} />}
        {page === 'profile' && <Profile go={go} user={user} address={address} />}
        {page === 'addresses' && <Addresses go={go} address={address} setAddress={setAddress} />}
        {page === 'help' && <Help go={go} />}
        {page === 'complaint' && <Complaint go={go} complaint={complaint} setComplaint={setComplaint} />}
        {page === 'review' && <Review go={go} rating={rating} setRating={setRating} text={reviewText} setText={setReviewText} />}
        {page === 'settings' && <Settings go={go} />}
        {page === 'about' && <Info go={go} title="Tentang Washly" />}
        {page === 'terms' && <Info go={go} title="Ketentuan Layanan" />}
        {page === 'scan' && <Scan go={go} />}
        {page === 'success' && <Success go={go} message={message} />}
        {page === 'payment-success' && <Success go={go} message="Pembayaran berhasil (simulasi)." />}
        {page !== 'login' && page !== 'register' && <BottomNav active={tab} go={goTab} />}
      </div>
    </div>
  )
}

function Header({ title, go, subtitle, backTo = 'home' }) {
  return (
    <header className="head">
      <button className="back" onClick={() => go(backTo)}>‹</button>
      <div>
        <h2>{title}</h2>
        {subtitle && <small>{subtitle}</small>}
      </div>
    </header>
  )
}

function Home({ user, balance, points, orders, go }) {
  return (
    <main className="page">
      <header className="home-top">
        <div>
          <p className="muted">Selamat datang kembali</p>
          <h1>Halo, {user.name || 'Pengguna'}! <span>✦</span></h1>
          <p className="muted tiny">Kost Putri Melati, Siliwangi - Tasikmalaya</p>
        </div>
        <button className="icon-button" onClick={() => go('notifications')}>♧</button>
      </header>

      <section className="wallet">
        <div className="wallet-row"><span>✦ WashlyPay</span><span>{points} Pts</span></div>
        <p className="muted-light">Saldo kamu</p>
        <h1>Rp {balance.toLocaleString('id-ID')}</h1>
        <div className="wallet-buttons">
          <button onClick={() => go('wallet')}>＋ Top Up</button>
          <button onClick={() => go('history')}>↗ Riwayat</button>
          <button onClick={() => go('voucher')}>◇ Voucher</button>
        </div>
      </section>

      <div className="section-row">
        <h3>Pesanan Berjalan</h3>
        <button className="link" onClick={() => go('orders')}>Lihat semua</button>
      </div>

      {orders.length > 0 ? (
        <section className="order-preview" onClick={() => go('order-detail')}>
          <div className="row spread"><span className="tag">{orders[0].status}</span><b>{orders[0].id}</b></div>
          <h3>{orders[0].service}</h3>
          <p className="muted">{orders[0].detail}</p>
          <div className="progress"><i /></div>
          <button className="link" onClick={(e) => { e.stopPropagation(); go('tracking') }}>Lihat Tracking →</button>
        </section>
      ) : <Empty text="Belum ada pesanan berjalan." />}

      <h3 className="section">Layanan Washly</h3>
      <div className="service-grid">
        <button className="service-tile teal" onClick={() => go('pickup')}>
          <div className="tile-icon">♧</div><h3>Antar-Jemput</h3><p>Laundry dijemput dan diantar</p><b>Pesan sekarang →</b>
        </button>
        <button className="service-tile gold" onClick={() => go('outlets')}>
          <div className="tile-icon">▣</div><h3>Self-Service</h3><p>Cuci sendiri di outlet</p><b>Cari outlet →</b>
        </button>
      </div>

      <div className="banner" onClick={() => go('help')}>
        <div><b>Butuh bantuan?</b><p>Washly CS siap membantu kamu</p></div><span>›</span>
      </div>
      <div className="quick-links">
        <button onClick={() => go('orders')}>📋 Pesanan</button>
        <button onClick={() => go('wallet')}>💳 WashlyPay</button>
        <button onClick={() => go('profile')}>👤 Profil</button>
      </div>
    </main>
  )
}

function Login({ go, user, setUser }) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleLogin = () => {
  if (!user.email.trim() || !password.trim()) {
    setError('Email dan kata sandi wajib diisi.')
    return
  }

  const email = user.email.trim().toLowerCase()
  const accounts = JSON.parse(localStorage.getItem('washlyAccounts') || '[]')

  const account = accounts.find((item) => item.email === email)

  if (!account) {
    setError('Akun belum terdaftar. Silakan daftar terlebih dahulu.')
    return
  }

  if (account.password !== password) {
    setError('Kata sandi salah.')
    return
  }

  setUser({ name: account.name, email: account.email })
  setError('')
  go('home')
}

  return (
    <main className="page auth">
  <div className="washly-logo">
    <span className="logo-drop">💧</span>
    <h1>Washly</h1>
  </div>

  <div className="hero">
    <h1>Cucian Beres,<br />Hidup Lebih Praktis.</h1>
    <p>Kelola laundry dengan mudah, nyaman, dan selalu terpantau.</p>
  </div>

      <label>Email / Nomor WhatsApp
        <input
          value={user.email}
          onChange={(e) => {
            setUser({ ...user, email: e.target.value })
            setError('')
          }}
          placeholder="Masukkan email atau nomor"
        />
      </label>

      <label>Kata Sandi
        <input
          type="password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value)
            setError('')
          }}
          placeholder="Masukkan kata sandi"
        />
      </label>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      <button className="primary" onClick={handleLogin}>
        Masuk
      </button>

      <button className="outline" onClick={() => go('register')}>
        Buat Akun
      </button>

      <button className="text-action" onClick={() => go('home')}>
        Lewati (Demo)
      </button>
    </main>
  )
}

function Register({ go, user, setUser }) {
  const [password, setPassword] = useState('')
  const [registerName, setRegisterName] = useState('')
  const [error, setError] = useState('')

  const handleRegister = () => {
  if (!registerName.trim() || !user.email.trim() || !password.trim()) {
    setError('Nama, email/WhatsApp, dan kata sandi wajib diisi.')
    return
  }

  if (password.length < 6) {
    setError('Kata sandi minimal 6 karakter.')
    return
  }

  const email = user.email.trim().toLowerCase()
  const accounts = JSON.parse(localStorage.getItem('washlyAccounts') || '[]')

  if (accounts.some((account) => account.email === email)) {
    setError('Email ini sudah terdaftar. Silakan login.')
    return
  }

  const newAccount = {
    name: registerName.trim(),
    email: email,
    password: password,
  }

  accounts.push(newAccount)
  localStorage.setItem('washlyAccounts', JSON.stringify(accounts))

  setUser({ name: newAccount.name, email: newAccount.email })
  setRegisterName('')
  setError('')
  alert('Pendaftaran berhasil!')
  go('home')
}

  return (
    <main className="page">
      <div className="washly-logo">
  <span className="logo-drop">💧</span>
  <h1>Washly</h1>
</div>

      <Header title="Buat Akun" go={go} />
      <p className="muted">Daftar untuk mulai menggunakan Washly.</p>

      <label>Nama lengkap
        <input
          value={registerName}
          onChange={(e) => {
            setRegisterName(e.target.value)
            setError('')
          }}
          placeholder="Masukkan nama lengkap"
        />
      </label>

      <label>Email / WhatsApp
        <input
          value={user.email}
          onChange={(e) => {
            setUser({ ...user, email: e.target.value })
            setError('')
          }}
          placeholder="Masukkan email atau nomor WhatsApp"
        />
      </label>

      <label>Kata sandi
        <input
          type="password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value)
            setError('')
          }}
          placeholder="Buat kata sandi (minimal 6 karakter)"
        />
      </label>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      <button className="primary" onClick={handleRegister}>
        Daftar
      </button>

      <button className="text-action" onClick={() => go('login')}>
        Sudah punya akun? Masuk
      </button>
    </main>
  )
}

function Pickup({ go, address, setAddress, note, setNote, date, setDate, slot, setSlot, service, setService }) {
  const times = ['09:00–11:00', '11:00–13:00', '14:00–16:00', '17:00–19:00']
  return (
    <main className="page">
      <Header title="Jadwal & Alamat Jemput" go={go} subtitle="Langkah 1 dari 3" />
      <section className="card">
        <h3>Alamat Penjemputan</h3>
        <textarea value={address} onChange={(e) => setAddress(e.target.value)} />
        <button className="outline" onClick={() => go('addresses')}>Pilih Alamat</button>
      </section>
      <section className="card">
        <h3>Catatan untuk Driver (Opsional)</h3>
        <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Contoh: titip di resepsionis" />
      </section>
      <h3 className="section">Pilih Jadwal Jemput</h3>
      <div className="options">
        {['Hari Ini', 'Besok', 'Lusa'].map((d) => <button key={d} className={date === d ? 'selected' : ''} onClick={() => setDate(d)}>{d}</button>)}
      </div>
      <div className="slot-grid">
        {times.map((t, i) => <button key={t} disabled={i === 0} className={`slot ${slot === t ? 'selected' : ''} ${i === 0 ? 'disabled-slot' : ''}`} onClick={() => setSlot(t)}>{t}<small>{i === 0 ? 'Slot Penuh' : 'Tersedia'}</small></button>)}
      </div>
      <h3 className="section">Kecepatan Layanan</h3>
      {Object.entries(rates).map(([name, price]) => (
        <button key={name} className={`choice ${service === name ? 'selected' : ''}`} onClick={() => setService(name)}>
          <div><b>{name}</b><p>{name === 'Reguler' ? '2 Hari · Hemat, teliti & harum' : name === 'Express' ? '24 Jam · Prioritas' : '8 Jam · Laundry darurat'}</p></div>
          <strong>Rp {price.toLocaleString('id-ID')}/kg</strong>
        </button>
      ))}
      <button className="primary" onClick={() => go('items')}>Lanjut ke Catat Item</button>
    </main>
  )
}

function Items({ go, weight, setWeight, items, setItems, scent, setScent, note, setNote, total }) {
  const clothing = ['Kaus / T-Shirt', 'Kemeja', 'Celana / Jeans', 'Pakaian Dalam', 'Sprei / Selimut / Handuk']
  const change = (name, val) => setItems((prev) => ({ ...prev, [name]: Math.max(0, (prev[name] || 0) + val) }))
  return (
    <main className="page">
      <Header title="Catat Item & Preferensi" go={go} subtitle="Langkah 2 dari 3" />
      <section className="card">
        <div className="row spread"><h3>Estimasi Bobot</h3><span className="tag">Min. 3 Kg</span></div>
        <div className="counter"><button onClick={() => setWeight(Math.max(3, weight - 1))}>−</button><strong>{weight} Kg</strong><button onClick={() => setWeight(weight + 1)}>+</button></div>
        <p className="muted">Bobot akan ditimbang ulang di outlet.</p>
      </section>
      <section className="card">
        <h3>Rincian Item Pakaian</h3>
        {clothing.map((name) => (
          <div className="item-row" key={name}>
            <span>{name}</span><div className="counter small"><button onClick={() => change(name, -1)}>−</button><b>{items[name] || 0}</b><button onClick={() => change(name, 1)}>+</button></div>
          </div>
        ))}
      </section>
      <section className="card">
        <h3>Foto Kondisi / Noda</h3>
        <p className="muted">Upload foto belum terhubung pada demo.</p>
        <button className="outline" onClick={() => alert('Fitur upload foto memerlukan integrasi.')}>＋ Tambahkan Foto</button>
      </section>
      <section className="card">
        <h3>Instruksi Khusus</h3>
        <textarea value={note} onChange={(e) => setNote(e.target.value)} placeholder="Contoh: noda di kerah kemeja putih" />
      </section>
      <section className="card">
        <h3>Aroma & Formula</h3>
        <div className="options">
          {['Lavender', 'Ocean Breeze', 'Baby Soft'].map((s) => <button key={s} className={scent === s ? 'selected' : ''} onClick={() => setScent(s)}>{s}{s === 'Baby Soft' ? ' (+Rp 2.000)' : ''}</button>)}
        </div>
      </section>
      <div className="total"><span>Estimasi {weight} Kg</span><strong>Rp {total.toLocaleString('id-ID')}</strong></div>
      <button className="primary" onClick={() => go('pickup-payment')}>Lanjut Bayar</button>
    </main>
  )
}
function PickupPayment({ go, balance, setBalance, weight, service, rate, scent, date, slot, address, createOrder }) {
  const total = weight * rate + (scent === 'Baby Soft' ? 2000 : 0)
  return (
    <main className="page">
      <Header title="Konfirmasi & Pembayaran" go={go} subtitle="Langkah 3 dari 3" />
      <section className="card">
        <h3>Jadwal Penjemputan</h3><p>{date} · {slot}</p>
        <h3>Alamat</h3><p>{address}</p>
      </section>
      <section className="card">
        <h3>Rincian Tagihan</h3>
        <BillRow label={`Laundry ${service} · ${weight} Kg`} value={`Rp ${(weight * rate).toLocaleString('id-ID')}`} />
        <BillRow label={`Aroma ${scent}`} value={scent === 'Baby Soft' ? 'Rp 2.000' : 'Gratis'} />
        <BillRow label="Antar-Jemput" value="Gratis" />
        <BillRow label="Biaya Layanan" value="Gratis" />
      </section>
      <section className="card">
        <h3>Metode Pembayaran</h3>
        <p>WashlyPay</p><p>Saldo: Rp {balance.toLocaleString('id-ID')}</p>
        <button className="outline" onClick={() => go('wallet')}>Top Up Saldo</button>
      </section>
      <div className="total"><span>Total</span><strong>Rp {total.toLocaleString('id-ID')}</strong></div>
      <button className="primary" onClick={() => {
        if (balance < total) { alert('Saldo tidak mencukupi. Silakan top up.'); return }
        setBalance(balance - total)
        createOrder({ service: `Kiloan ${service}`, detail: `${weight} Kg · ${scent}`, price: total, type: 'Antar-Jemput' })
      }}>Bayar Sekarang</button>
    </main>
  )
}

function Outlets({ go, setOutlet }) {
  return (
    <main className="page">
      <Header title="Outlet Terdekat" go={go} />
      <div className="map-placeholder">⌖<p>Area Tasikmalaya</p><small>Pratinjau peta (simulasi)</small></div>
      <h3 className="section">Daftar Outlet</h3>
      {outletData.map((o) => (
        <button key={o.id} className="card outlet-card" onClick={() => { setOutlet(o); go('outlet-detail') }}>
          <h3>{o.name}</h3><p>{o.address}</p><span className="tag">{o.distance}</span><b>›</b>
        </button>
      ))}
    </main>
  )
}

function OutletDetail({ go, outlet, setMachine }) {
  return (
    <main className="page">
      <Header title="Detail Outlet" go={go} />
      <section className="card"><h2>{outlet.name}</h2><p>{outlet.address}</p><p>Jam Operasional: 07.00–22.00</p><p className="tag">Outlet simulasi</p></section>
      <h3 className="section">Pilih Mesin</h3>
      {machineData.map((m) => (
        <button key={m.id} className="choice" onClick={() => { setMachine(m); go('machine') }}>
          <div><b>{m.id} · {m.type}</b><p>{m.capacity}</p></div>
          <span className={m.available ? 'status-green' : 'status-red'}>{m.available ? 'Tersedia' : 'Dipakai'}</span>
        </button>
      ))}
    </main>
  )
}

function MachinePage({ go, machine, outlet, duration, setDuration }) {
  if (!machine) return <main className="page"><Empty text="Mesin belum dipilih."/><button className="primary" onClick={() => go('outlet-detail')}>Kembali</button></main>
  return (
    <main className="page">
      <Header title="Detail Mesin" go={go} />
      <section className="card">
        <div className="machine-icon">▣</div><h2>{machine.id}</h2><p>{machine.type} · {machine.capacity}</p><span className="status-green">Tersedia</span>
      </section>
      <section className="card"><h3>Outlet</h3><p>{outlet.name}</p><p>{outlet.address}</p></section>
      <h3 className="section">Pilih Durasi</h3>
      {[30,40,50,60].map((d) => <button key={d} className={`choice ${duration === d ? 'selected' : ''}`} onClick={() => setDuration(d)}><b>{d} Menit</b><strong>Rp {((d / 10) * 3000).toLocaleString('id-ID')}</strong></button>)}
      <button className="primary" onClick={() => go('machine-payment')}>Lanjut Pembayaran</button>
    </main>
  )
}

function MachinePayment({ go, machine, outlet, duration, balance, setBalance, createOrder }) {
  const total = duration / 10 * 3000
  return (
    <main className="page">
      <Header title="Pembayaran Self-Service" go={go} />
      <section className="card"><h3>Detail Penggunaan</h3><p>{outlet.name}</p><p>{machine?.id} · {machine?.type}</p><p>Durasi: {duration} Menit</p></section>
      <section className="card"><h3>WashlyPay</h3><p>Saldo: Rp {balance.toLocaleString('id-ID')}</p><button className="outline" onClick={() => go('wallet')}>Top Up</button></section>
      <div className="total"><span>Total</span><strong>Rp {total.toLocaleString('id-ID')}</strong></div>
      <button className="primary" onClick={() => {
        if (balance < total) { alert('Saldo tidak mencukupi.'); return }
        setBalance(balance - total)
        createOrder({ service: `Self-Service ${machine?.type || 'Mesin'}`, detail: `${machine?.id} · ${duration} Menit`, price: total, type: 'Self-Service' })
      }}>Bayar & Mulai</button>
    </main>
  )
}

function Orders({ go, orders, filter, setFilter }) {
  const list = filter === 'Semua' ? orders : orders.filter((o) => o.type === filter)
  return (
    <main className="page">
      <Header title="Pesanan Saya" go={go} />
      <div className="options">
        {['Semua', 'Antar-Jemput', 'Self-Service'].map((f) => <button key={f} className={filter === f ? 'selected' : ''} onClick={() => setFilter(f)}>{f}</button>)}
      </div>
      {list.length ? list.map((o) => <button className="card order-preview" key={o.id} onClick={() => go('order-detail')}><span className="tag">{o.status}</span><h3>{o.service}</h3><p>{o.detail}</p><p>{o.id}</p><b>Rp {o.price?.toLocaleString('id-ID')}</b></button>) : <Empty text="Tidak ada pesanan pada kategori ini."/>}
    </main>
  )
}

function OrderDetail({ go, order }) {
  return (
    <main className="page">
      <Header title="Detail Pesanan" go={go} />
      {!order ? <Empty text="Pesanan tidak ditemukan."/> : <>
        <section className="card"><span className="tag">{order.status}</span><h2>{order.id}</h2><h3>{order.service}</h3><p>{order.detail}</p><p>Rp {order.price?.toLocaleString('id-ID')}</p></section>
        <section className="card"><h3>Progres Pesanan</h3><ProgressSteps status={order.status}/></section>
        <button className="primary" onClick={() => go('tracking')}>Lihat Tracking</button>
        <button className="outline" onClick={() => go('review')}>Beri Ulasan</button>
        <button className="outline" onClick={() => go('complaint')}>Ajukan Komplain</button>
      </>}
    </main>
  )
}

function ProgressSteps({ status }) {
  const steps = ['Pesanan Dibuat','Kurir Menjemput','Laundry Diproses','Siap Diantar','Pesanan Selesai']
  const current = status === 'Menunggu Konfirmasi' ? 0 : status === 'Sedang Dicuci' ? 2 : 1
  return <div className="steps">{steps.map((s,i)=><div className={`step ${i<=current?'done':''}`} key={s}><span>{i<=current?'✓':i+1}</span><p>{s}</p></div>)}</div>
}

function Tracking({ go, order }) {
  return (
    <main className="page">
      <Header title="Live Tracking" go={go} />
      <div className="map-placeholder">⌖<p>Tracking pesanan</p><small>Lokasi real-time belum terhubung</small></div>
      <section className="card"><h3>{order?.id || 'Pesanan'}</h3><p>{order?.status || 'Status'}</p><ProgressSteps status={order?.status}/></section>
      <button className="outline" onClick={() => go('help')}>Hubungi CS</button>
    </main>
  )
}

function Wallet({ go, balance, points, topUp, setTopUp, setBalance }) {
  const presets = [25000,50000,100000,200000]
  return (
    <main className="page">
      <Header title="WashlyPay" go={go} backTo="profile"/>
      <section className="wallet"><p>Saldo</p><h1>Rp {balance.toLocaleString('id-ID')}</h1><p>{points} Pts</p></section>
      <h3 className="section">Top Up Saldo</h3>
      <div className="options wrap">
        {presets.map((p) => <button key={p} className={topUp === p ? 'selected' : ''} onClick={() => setTopUp(p)}>Rp {p.toLocaleString('id-ID')}</button>)}
      </div>
      <section className="card"><h3>Metode Pembayaran</h3><p>QRIS / Virtual Account (simulasi)</p></section>
      <button className="primary" onClick={() => {setBalance(balance+topUp);alert('Top up simulasi berhasil!')}}>Top Up Rp {topUp.toLocaleString('id-ID')}</button>
      <button className="outline" onClick={() => go('history')}>Riwayat Transaksi</button>
    </main>
  )
}

function Voucher({ go, voucher, setVoucher }) {
  return (
    <main className="page">
      <Header title="Voucher" go={go} backTo="profile"/>
      <section className="card"><h3>Voucher Saya</h3><div className="voucher"><b>WASHLY10</b><p>Diskon 10% untuk layanan laundry.</p></div><div className="voucher"><b>NEWUSER</b><p>Voucher pengguna baru (demo).</p></div></section>
      <label>Masukkan Kode Voucher<input value={voucher} onChange={(e)=>setVoucher(e.target.value)} placeholder="Kode voucher"/></label>
      <button className="primary" onClick={()=>alert('Voucher simulasi diperiksa.')}>Gunakan Voucher</button>
    </main>
  )
}

function History({ go, orders }) {
  return (
    <main className="page">
      <Header title="Riwayat Pesanan" go={go} backTo="profile"/>
      <h3 className="section">Riwayat Pesanan</h3>
      {orders.map((o)=><div className="card" key={o.id}><b>{o.id}</b><p>{o.service} · {o.detail}</p><p>{o.status}</p><strong>Rp {o.price?.toLocaleString('id-ID')}</strong></div>)}
    </main>
  )
}

function Notifications({ go, orders }) {
  return (
    <main className="page">
      <Header title="Notifikasi" go={go} />
      <div className="card"><h3>Selamat datang di Washly!</h3><p>Gunakan layanan laundry yang praktis melalui Washly.</p></div>
      {orders.map((o)=><div className="card" key={o.id}><h3>Update Pesanan</h3><p>{o.id} · {o.status}</p></div>)}
      <div className="card"><h3>Promo</h3><p>Gunakan voucher promo untuk layanan laundry (demo).</p></div>
    </main>
  )
}
function Profile({ go, user, address }) {
  return (
    <main className="page">
      <Header title="Akun" backTo="profile"/>
      <div className="profile-head"><div className="avatar">N</div><h2>{user.name}</h2><p>{user.email || 'Pengguna Washly'}</p></div>
      <button className="menu-row" onClick={()=>go('addresses')}>⌖ Alamat Saya <span>›</span></button>
      <button className="menu-row" onClick={()=>go('wallet')}>◈ WashlyPay <span>›</span></button>
      <button className="menu-row" onClick={()=>go('history')}>▤ Riwayat Pesanan <span>›</span></button>
      <button className="menu-row" onClick={()=>go('voucher')}>◇ Voucher <span>›</span></button>
      <button className="menu-row" onClick={()=>go('help')}>♧ Pusat Bantuan <span>›</span></button>
      <button className="menu-row" onClick={()=>go('settings')}>⚙ Pengaturan <span>›</span></button>
      <button className="menu-row" onClick={()=>go('about')}>ⓘ Tentang Washly <span>›</span></button>
      <button className="outline" onClick={()=>go('login')}>Keluar</button>
    </main>
  )
}

function Addresses({ go, address, setAddress }) {
  const [newAddress,setNewAddress]=useState(address)
  return (
    <main className="page">
      <Header title="Alamat Saya" go={go} backTo="profile"/>
      <section className="card"><h3>Alamat Utama</h3><textarea value={newAddress} onChange={(e)=>setNewAddress(e.target.value)}/><button className="primary" onClick={()=>{setAddress(newAddress);go('profile')}}>Simpan Alamat</button></section>
      <button className="outline" onClick={()=>setNewAddress('')}>＋ Tambah Alamat Baru</button>
    </main>
  )
}

function Help({ go }) {
  const faqs = [
    ['Bagaimana cara memesan laundry?','Pilih layanan Antar-Jemput, isi jadwal, item dan pembayaran.'],
    ['Bagaimana menggunakan Self-Service?','Pilih outlet, pilih mesin yang tersedia, lalu lakukan pembayaran simulasi.'],
    ['Bagaimana pembayaran dilakukan?','Prototipe menyediakan simulasi pembayaran melalui WashlyPay.'],
    ['Bagaimana mengajukan komplain?','Buka menu komplain dan isi detail permasalahan.'],
  ]
  return (
    <main className="page">
      <Header title="Pusat Bantuan" go={go} backTo="profile"/>
      <section className="card"><h3>Washly Care</h3><p>Bagaimana kami bisa membantu kamu?</p><button className="primary" onClick={()=>go('complaint')}>Ajukan Komplain</button></section>
      <h3 className="section">Pertanyaan Umum</h3>
      {faqs.map(([q,a])=><details className="card" key={q}><summary>{q}</summary><p>{a}</p></details>)}
      <button className="outline" onClick={()=>alert('Kontak CS belum terintegrasi.')}>Hubungi Customer Service</button>
    </main>
  )
}

function Complaint({ go, complaint, setComplaint }) {
  const [category,setCategory]=useState('Pesanan')
  return (
    <main className="page">
      <Header title="Komplain" go={go} backTo="profile"/>
      <label>Kategori
        <select value={category} onChange={(e)=>setCategory(e.target.value)}><option>Pesanan</option><option>Pembayaran</option><option>Kurir</option><option>Mesin</option><option>Lainnya</option></select>
      </label>
      <label>Detail Komplain
        <textarea value={complaint} onChange={(e)=>setComplaint(e.target.value)} placeholder="Jelaskan masalah yang dialami"/>
      </label>
      <button className="primary" onClick={() => {
  if (!complaint.trim()) {
    alert('Isi detail komplain terlebih dahulu.');
    return;
  }
  alert('Komplain berhasil dikirim (simulasi).');
  go('home');
}}>Kirim Komplain</button>
    </main>
  )
}

function Review({ go, rating, setRating, text, setText }) {
  return (
    <main className="page">
      <Header title="Ulasan" go={go}/>
      <section className="card"><h3>Berikan Rating</h3><div className="stars">{[1,2,3,4,5].map((n)=><button key={n} onClick={()=>setRating(n)}>{n<=rating?'★':'☆'}</button>)}</div><p>{rating} dari 5</p></section>
      <label>Ulasan<textarea value={text} onChange={(e)=>setText(e.target.value)} placeholder="Ceritakan pengalamanmu"/></label>
      <button className="primary" onClick={()=>{alert('Ulasan disimpan (simulasi).');go('home')}}>Kirim Ulasan</button>
    </main>
  )
}

function Settings({ go }) {
  const [push,setPush]=useState(true)
  const [promo,setPromo]=useState(true)
  return (
    <main className="page">
      <Header title="Pengaturan" go={go} backTo="profile"/>
      <div className="menu-row"><span>Notifikasi Pesanan</span><input type="checkbox" checked={push} onChange={(e)=>setPush(e.target.checked)}/></div>
      <div className="menu-row"><span>Notifikasi Promo</span><input type="checkbox" checked={promo} onChange={(e)=>setPromo(e.target.checked)}/></div>
      <button className="menu-row" onClick={()=>go('terms')}>Ketentuan Layanan ›</button>
      <button className="menu-row" onClick={()=>go('about')}>Tentang Washly ›</button>
    </main>
  )
}

function Info({ go, title }) {
  return (
    <main className="page">
      <Header title={title} go={go}/>
      <section className="card"><h2>Washly</h2><p>Washly adalah prototipe aplikasi layanan laundry yang dirancang untuk memudahkan pengguna mengakses layanan Antar-Jemput dan Self-Service.</p><p>Prototipe ini dikembangkan untuk demonstrasi alur layanan.</p></section>
    </main>
  )
}

function Scan({ go }) {
  return (
    <main className="page">
      <Header title="Scan QR" go={go}/>
      <div className="map-placeholder">▦<p>QR Scanner</p><small>Scanner belum terhubung.</small></div>
      <button className="primary" onClick={()=>go('outlets')}>Pilih Outlet</button>
    </main>
  )
}

function Success({ go, message }) {
  return (
    <main className="page success">
      <div className="success-icon">✓</div>
      <h1>Berhasil!</h1><p>{message}</p>
      <button className="primary" onClick={()=>go('orders')}>Lihat Pesanan</button>
      <button className="outline" onClick={()=>go('home')}>Kembali ke Beranda</button>
    </main>
  )
}

function Empty({ text }) {
  return <div className="empty"><div>◌</div><p>{text}</p></div>
}

function BillRow({label,value}) {
  return <div className="bill-row"><span>{label}</span><b>{value}</b></div>
}

function BottomNav({active,go}) {
  const tabs=[['Beranda','⌂'],['Pesanan','▤'],['Notif','♧'],['Akun','♙']]
  return (
    <nav className="bottom-nav">
      {tabs.map(([name,icon])=><button key={name} className={active===name?'nav-active':''} onClick={()=>go(name)}><span>{icon}</span>{name}</button>)}
    </nav>
  )
}

export default App