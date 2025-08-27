import React from "react";
import { LocaleConsumer } from "../contexts/LocaleContext";

function SearchBar({keyword, SearchKey}) {
  return (
    <LocaleConsumer>
      {({ locale }) => {
        return (
          <input type="text" className="search-bar" placeholder={locale === 'id' ? 'Masukan Pencarian...' : 'Enter Search...'} value={keyword} onChange={(data) => SearchKey(data.target.value)} />
        );
      }}
    </LocaleConsumer>
  );
}

export default SearchBar;