import React from "react";
import { getArchivedNotes,deleteNote, archiveNote, unarchiveNote } from "../utils/api";
import NoteList from "../components/NoteList";
import { LocaleConsumer } from "../contexts/LocaleContext";


class ArchivePage extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      notes: [],
      loading: false,
    };

    this.onDeleteNoteHandler = this.onDeleteNoteHandler.bind(this);
    this.onArchiveNoteHandler = this.onArchiveNoteHandler.bind(this);
    this.setLoading = this.setLoading.bind(this);
  }

  async componentDidMount() {
    this.setState({ loading: true });
    try {
      const { data } = await getArchivedNotes();
      setTimeout(() => {
        this.setState({
          notes: data,
          loading: false,
        });
      }, 1500);
    } catch (error) {
      setTimeout(() => this.setState({ loading: false }), 1500);
    }
  }

  async onDeleteNoteHandler(id) {
    await deleteNote(id);
    const { data } = await getArchivedNotes();
    this.setState({ notes: data });
  }

  setLoading(value) {
    if (value) {
      this.setState({ loading: true });
    } else {
      setTimeout(() => this.setState({ loading: false }), 500);
    }
  }

  async onArchiveNoteHandler(id) {
    const note = this.state.notes.find((n) => n.id === id);
    if (!note) return;
    note.archived ? await unarchiveNote(id) : await archiveNote(id);
    const { data } = await getArchivedNotes();
    this.setState({ notes: data });
  }

  render() {
    return (
      <LocaleConsumer>
        {({ locale }) => {
          return (
            <div>
              <h2>{locale === 'id' ? 'Arsipan' : 'Archived'}</h2>
              {this.state.loading && (<div className="global-loading">⏳ Loading data...</div>)}
              {this.state.notes.length > 0 ? (
                <NoteList notes={this.state.notes} onDelete={this.onDeleteNoteHandler} onArchive={this.onArchiveNoteHandler} />
              ) : (
                <div className="empty-message">
                  <p>{locale === 'id' ? '📄 Arsip Kosong' : '📄 Archive Empty'}</p>
                </div>
              )}
            </div>
          );
        }}
      </LocaleConsumer>      
    );
  }
}

export default ArchivePage;