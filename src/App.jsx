import { useState } from "react";
import JournalForm from "./componen/journalform";
import JournalUi from "./componen/JournalUi";
import JournalTambah from "./componen/journaltambah";
function App() {
  const [nama, setNama] = useState("");
  const [pesan, setPesan] = useState("");
  const [gambar, setGambar] = useState("");

  return (
   <>
                                                                                            <div class="bg-orange-100  text-stone-700">
                                                                                              <div className="navbar bg-orange-50 shadow-sm a">
                                                                                                  <a className="btn btn-ghost text-xl text-cente text-stone-500">JOURNAL -TUGAS P3</a>
                                                                                                  </div>
                                                                                                      <div class="flex flex-row justify- mt-30 ">
      <JournalForm
        nama={nama} setNama={setNama}
        pesan={pesan} setPesan={setPesan}
        gambar={gambar} setGambar={setGambar}
      />
                                                                                                    <div class="m-auto">
      <JournalUi  nama={nama} pesan={pesan} gambar={gambar} /></div>
    </div>
      <JournalTambah nama={nama} pesan={pesan} gambar={gambar}/></div>
    </>
  );
}

export default App;