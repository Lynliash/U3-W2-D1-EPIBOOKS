import { Component } from "react";
import { Row, Col, Form } from "react-bootstrap";
import SingleBook from "./SingleBook";
import CommentArea from "./CommentArea";

class BookList extends Component {
  state = {
    searchQuery: "",
    selectedAsin: null,
  };

  render() {
    return (
      <>
        {/* SEARCH */}
        <Row className="justify-content-center mt-3">
          <Col xs={12} md={6}>
            <Form.Control
              type="search"
              placeholder="Cerca un libro"
              value={this.state.searchQuery}
              onChange={(e) => this.setState({ searchQuery: e.target.value })}
            />
          </Col>
        </Row>

        {/* DUE COLONNE */}
        <Row className="mt-4">
          {/* SINISTRA: LIBRI */}
          <Col xs={12} md={8}>
            <Row className="g-3">
              {this.props.books
                .filter((b) => b.title.toLowerCase().includes(this.state.searchQuery.toLowerCase()))
                .map((b) => (
                  <Col xs={12} md={6} lg={4} key={b.asin}>
                    <SingleBook book={b} isSelected={this.state.selectedAsin === b.asin} onClick={() => this.setState({ selectedAsin: b.asin })} />
                  </Col>
                ))}
            </Row>
          </Col>

          {/* DESTRA: COMMENTI */}
          <Col xs={12} md={4}>
            {this.state.selectedAsin ? (
              <CommentArea asin={this.state.selectedAsin} />
            ) : (
              <p className="text-center mt-5">Seleziona un libro per vedere i commenti</p>
            )}
          </Col>
        </Row>
      </>
    );
  }
}

export default BookList;
