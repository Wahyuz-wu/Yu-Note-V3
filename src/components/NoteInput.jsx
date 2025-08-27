import React from "react";

class NoteInput extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      title: '',
      body: '',
      limit: 50,
    };

    this.onTitleLimitChangeEventHandler = this.onTitleLimitChangeEventHandler.bind(this);
    this.onBodyChangeEventHandler = this.onBodyChangeEventHandler.bind(this);
    this.onSubmitEventHandler = this.onSubmitEventHandler.bind(this);
  }

  onTitleLimitChangeEventHandler(event) {
    const input = event.target.value;

    this.setState(() => {
      return {
        title: input.slice(0, 50),
        limit: Math.max(50 - input.length, 0),
      };
    });
  }

  onBodyChangeEventHandler(event) {
    this.setState(() => {
      return {
        body: event.target.value,
      };
    });
  }

  onSubmitEventHandler(event) {
    event.preventDefault();

    this.props.addNote({
      id: +new Date(),
      title: this.state.title,
      body: this.state.body,
      achived: false,
      createdAt: new Date().toISOString(),
    });

    this.setState(() => {
      return {
        title: "",
        body: "",
        limit: 50,
      };
    });
  }

  render() {
    return (
      <form className="note-input" onSubmit={this.onSubmitEventHandler}>
        <p className="note-input__title__char-limit">Sisa Karakter : {this.state.limit}</p>
        <input type="text" placeholder="Judul" value={this.state.title} onChange={this.onTitleLimitChangeEventHandler} required />
        <textarea type="text" placeholder="Catatan..." value={this.state.body} onChange={this.onBodyChangeEventHandler} rows={10} required />
        <button type="submit">Tambah Catatan</button>
      </form>
    );
  }
}

export default NoteInput;