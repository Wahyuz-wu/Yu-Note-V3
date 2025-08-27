import React from 'react';
import NoteItem from "./NoteItem";
import { showFormattedDate } from '../utils';
import { LocaleConsumer } from '../contexts/LocaleContext';

function NoteList({ notes, onDelete, onArchive }) {
  return (
    <LocaleConsumer>
      {({ locale }) => {
        if (notes.length === 0) {
          return (
            <p className='empty-message'>
              {locale === 'id' ? 'Tidak Ada Catatan' : 'No Notes'}
            </p>
          );
        }

        return (
          <div className="note-list">
            {notes.map((note) => (
              <NoteItem {...note} key={note.id} id={note.id} onDelete={onDelete} onArchive={onArchive} />
            ))}
          </div>
        );
      }}
    </LocaleConsumer>
  );
}

export default NoteList;
