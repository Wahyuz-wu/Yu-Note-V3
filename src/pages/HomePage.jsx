import React from "react";
import { Link, useSearchParams } from "react-router-dom";
import NoteList from "../components/NoteList";
import SearchBar from "../components/SearchBar";
import { getActiveNotes, deleteNote, archiveNote, unarchiveNote } from "../utils/api";
import { LocaleConsumer } from "../contexts/LocaleContext";

class HomePage extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      notes: [],
      keyword: props.defaultKeyword || '',
      loading: false,
    }

    this.onSearchNoteHandler = this.onSearchNoteHandler.bind(this);
    this.onDeleteNoteHandler = this.onDeleteNoteHandler.bind(this);
    this.onArchiveNoteHandler =  this.onArchiveNoteHandler.bind(this);
    this.setLoading = this.setLoading.bind(this);
  }

  async componentDidMount() {
    this.setState({ loading: true });
    try {
      const { data } = await getActiveNotes();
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

  setLoading(value) {
    if (value) {
      this.setState({ loading: true });
    } else {
      setTimeout(() => this.setState({ loading: false }), 500);
    }
  }

  onSearchNoteHandler(keyword) {
    this.setState(() => {
      return {
        keyword,
      }
    });

    this.props.SearchKey(keyword);
  }

  async onDeleteNoteHandler(id) {
    await deleteNote(id);

    const { data } = await getActiveNotes();
    this.setState({ notes: data });
  }

  async onArchiveNoteHandler(id) {
    const note = this.state.notes.find((n) => n.id === id);
    if (!note) return;
    note.archived ? await unarchiveNote(id) : await archiveNote(id);
    const { data } = await getActiveNotes();
    this.setState({ notes: data });
  }

  render() {
    const filteredNotes = this.state.notes.filter((note) =>
      note.title.toLowerCase().includes(this.state.keyword.toLowerCase())
    );

    return (
      <LocaleConsumer>
        {({ locale }) => {
          return (
            <section>
              <SearchBar keyword={this.state.keyword} SearchKey={this.onSearchNoteHandler} />
              <h2>{locale === 'id' ? 'Daftar Catatan' : 'Note Lists'}</h2>
              {this.state.loading && (<div className="global-loading">⏳ Loading data...</div>)}
              <NoteList notes={filteredNotes} onDelete={this.onDeleteNoteHandler} onArchive={this.onArchiveNoteHandler} />
            </section>
           );
        }}
      </LocaleConsumer>
    )
  }
}

function HomePageWrapper() {
  const [searchParams, setSearchParams] = useSearchParams();
  const keyword = searchParams.get('keyword');
  function changeSearchParams(keyword) {
    setSearchParams({ keyword });
  }
 
  return <HomePage defaultKeyword={keyword} SearchKey={changeSearchParams}/>
}

export default HomePageWrapper;