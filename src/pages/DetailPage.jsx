import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getNote, deleteNote, archiveNote, unarchiveNote } from "../utils/api";
import { showFormattedDate } from "../utils";
import DeleteButton from "../components/DeleteButton";
import ArchiveButton from "../components/ArchiveButton";

class DetailPage extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      notes: [],
    };

    this.onDeleteNoteHandler = this.onDeleteNoteHandler.bind(this);
    this.onArchiveNoteHandler = this.onArchiveNoteHandler.bind(this);
  }

  async componentDidMount() {
    const { id } = this.props;
    const { data } = await getNote(id);
    
    this.setState(() => {
      return {
        notes: data,
      }
    })
  }

  async onDeleteNoteHandler() {
    const { id, navigate } = this.props;
    const note = this.state.notes;
    if (!note) return;

    await deleteNote(id);
    navigate(note.archived ? "/archives" : "/");
  }

  async onArchiveNoteHandler() {
    const { id, navigate } = this.props;
    const note = this.state.notes;

    note.archived ? (await unarchiveNote(id), navigate("/")) : (await archiveNote(id), navigate("/archives"));
  }

  render() {
    const note = this.state.notes;
    if (!note) {
      return (
        <div className="empty-message">
          <p>📄 Catatan tidak ditemukan</p>
        </div>
      );
    };

    return (
      <div className="note-detail">
        <h2 className="note-detail__title">{note.title}</h2>
        <p className="note-detail__date">{showFormattedDate(note.createdAt)}</p>
        <p className="note-detail__body">{note.body}</p>

        <div className="note-actions">
          <DeleteButton id={this.props.id} onDelete={this.onDeleteNoteHandler} />
          <ArchiveButton id={this.props.id} onArchive={this.onArchiveNoteHandler} isArchived={note?.archived || false} />
        </div>
      </div>
    );
  }
}

function DetailPageWrapper() {
  const { id } = useParams();
  const navigate = useNavigate();
  return <DetailPage id={id} navigate={navigate} />
}

export default DetailPageWrapper;