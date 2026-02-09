import { Component } from "react";
import CommentList from "./CommentList";
import AddComment from "./AddComment";
import Loading from "./Loading";
import Error from "./Error";

class CommentArea extends Component {
  state = {
    comments: [],
    isLoading: false,
    isError: false,
  };

  componentDidMount() {
    if (this.props.asin) {
      this.fetchComments();
    }
  }

  componentDidUpdate(prevProps) {
    if (prevProps.asin !== this.props.asin) {
      this.fetchComments();
    }
  }

  fetchComments = async () => {
    this.setState({ isLoading: true, isError: false });

    try {
      const response = await fetch("https://striveschool-api.herokuapp.com/api/comments/" + this.props.asin, {
        headers: {
          Authorization:
            "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OTg5ZWNjYTI4NzNjYjAwMTUwZjAyODQiLCJpYXQiOjE3NzA2NDY3MzAsImV4cCI6MTc3MTg1NjMzMH0.N1mqR3eeAvdSj17iWDH2S04-CHE7ox4K16bd75s62bI",
        },
      });

      if (response.ok) {
        const comments = await response.json();
        this.setState({
          comments: comments,
          isLoading: false,
        });
      } else {
        this.setState({
          isLoading: false,
          isError: true,
        });
      }
    } catch (error) {
      console.log("Errore", error);
      this.setState({
        isLoading: false,
        isError: true,
      });
    }
  };

  render() {
    return (
      <div className="text-center">
        {this.isLoading && <Loading />}
        {this.isError && <Error />}

        {!this.isLoading && !this.isError && (
          <>
            <AddComment asin={this.props.asin} />
            <CommentList commentsToShow={this.state.comments} />
          </>
        )}
      </div>
    );
  }
}

export default CommentArea;
