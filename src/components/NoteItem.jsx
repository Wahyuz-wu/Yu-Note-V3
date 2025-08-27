import React from 'react';
import NoteItemBody from "./NoteItemBody";
import DeleteButton from "./DeleteButton";
import ArchiveButton from './ArchiveButton';

function NoteItem({id, title, body, createdAt, onDelete, archived, onArchive}) {
  return (
    <div className="note-item">
      <NoteItemBody id={id} title={title} body={body} createdAt={createdAt} />
      <div className="note-item__action">
        <DeleteButton id={id} onDelete={onDelete} />
        <ArchiveButton id={id} onArchive={onArchive} isArchived={archived} />
      </div>
    </div>
  );
}

export default NoteItem;