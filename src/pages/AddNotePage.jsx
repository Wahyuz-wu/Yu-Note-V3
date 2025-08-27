import React from "react";
import { useNavigate } from "react-router-dom";
import { addNote } from "../utils/api";
import NoteInput from "../components/NoteInput";
import { LocaleConsumer } from "../contexts/LocaleContext";

function AddNotePage() {
  const navigate = useNavigate();

  async function onAddNoteHandler(note) {
    await addNote(note);
    navigate("/");
  }

  return (
    <LocaleConsumer>
      {({ locale }) => {
        return (
          <div>
            <h2>{locale === 'id' ? 'Tambah Catatan' : 'Add Notes'}</h2>
            <NoteInput addNote={onAddNoteHandler} />
          </div>
        );
      }}
    </LocaleConsumer>
  );
}

export default AddNotePage;