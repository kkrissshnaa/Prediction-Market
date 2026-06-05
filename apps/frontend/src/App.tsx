import { useUser } from './hooks/useUser';
import { useSupabase } from './hooks/useSupabase';
import axios from 'axios';

function App() {
  const supabase = useSupabase();
  const  {claims}  = useUser();


  return <div>
    {!claims && <button onClick={async () => {
      await supabase.auth.signInWithWeb3({
        chain: "solana",
        statement: "I confirm to come in :)",
      })
    }}>Connect your Wallet</button>}

    {claims && <button onClick={async () => {
      await supabase.auth.signOut()
    }}>Log Out</button>
    }
    {JSON.stringify(claims)}

    <button onClick={async ()=>{
      await supabase.auth.getSession().then(r =>{ 
      axios.post("http://localhost:3000/buy",{

      }, {
        headers:{
          Authorization: r.data.session.access_token
        }
      })
      })
    }}> Buy </button>
  </div>
}

export default App
