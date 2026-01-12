import axios from "axios";
import { useState } from "react";
import { Button, Form, Modal } from "react-bootstrap";
import { jwtDecode } from "jwt-decode";

export default function NewPostModal({ show, handleClose }) {
  const [postContent, setPostContent] = useState("");

  const handleSave = () => {
    const token = localStorage.getItem("authToken");

    const decode = jwtDecode(token);
    const userId = decode.id;

    //Prepare data to be sent
    const data = {
      title: "Post Title", //Add functionality to set this properly
      content: postContent,
      user_id: userId,
    };

    //Make your API call here
    axios
      .post(
        "https://6f6ae8f7-0b6b-4010-9ea8-034cf0ac076c-00-348zvd0z6acw5.pike.replit.dev/posts",
        data
      )
      .then((response) => {
        console.log("Success:", response.data);
        handleClose();
      })
      .catch((error) => {
        console.error("Error", error);
      });
  };

  return (
    <>
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton></Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group controlId="postContent">
              <Form.Control
                placeholder="What is happening?!"
                as="textarea"
                rows={3}
                onChange={(e) => setPostContent(e.target.value)}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button
            variant="primary"
            className="rounded-pill"
            onClick={handleSave}
          >
            Tweet
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
