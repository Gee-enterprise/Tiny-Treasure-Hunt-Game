import axios from "axios";
import React, { useState, useEffect, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import Carousel from "./Carousel";

// CHAT ANSWERS
const chatAnswers = [
  {
    keywords: ["hello", "hi", "hey"],
    answer:
      "Hello 👋 Welcome to Tiny Treasures Baby Shop! How can we help you today?"
  },

  {
    keywords: ["payment", "pay"],
    answer:
      "💳 We accept M-Pesa, cash and card payments."
  },

  {
    keywords: ["delivery"],
    answer:
      "🚚 We deliver baby products and children's clothes across Kenya."
  },

  {
    keywords: ["clothes", "kids", "baby", "children"],
    answer:
      "🧸 We sell cute baby clothes, kids outfits, pajamas, mittens, hats, socks and more."
  },

  {
    keywords: ["price", "cost"],
    answer:
      "💰 Our products are affordable and budget friendly for every parent."
  },

  {
    keywords: ["location", "shop"],
    answer:
      "📍 Tiny Treasures is your trusted baby shop for quality children's wear."
  }
];

const Getproducts = () => {

  // STATES
  const [loading, setLoading] =
    useState("");

  const [products, setProducts] =
    useState([]);

  const [error, setError] =
    useState("");

  const [toast, setToast] =
    useState(null);

  const [visibleCount, setVisibleCount] =
    useState(8);

  const [search, setSearch] =
    useState("");

  // CHAT STATES
  const [chatOpen, setChatOpen] =
    useState(false);

  const [chatMessages, setChatMessages] =
    useState([
      {
        role: "assistant",
        text:
          "Hi! 👋 Welcome to Tiny Treasures Baby Shop!"
      }
    ]);

  const [chatInput, setChatInput] =
    useState("");

  const [chatLoading, setChatLoading] =
    useState(false);

  const chatBottomRef = useRef(null);

  const navigate = useNavigate();

  const imagepath =
    "https://georginahhiggs.alwaysdata.net/static/images/";

  // CHECK LOGIN
  const isLoggedIn = () =>
    !!localStorage.getItem("user");

  // NAVIGATION
  const handleNav = (
    path,
    state = {}
  ) => {

    if (
      !isLoggedIn() &&
      path === "/addproduct"
    ) {

      navigate("/signup");

    } else {

      navigate(path, state);

    }
  };

  // GET PRODUCTS
  const getproducts = async () => {

    setLoading("Loading products...");

    try {

      const response =
        await axios.get(
          "https://georginahhiggs.alwaysdata.net/api/getproducts"
        );

      setProducts(response.data);

      setLoading("");

    } catch (err) {

      setError(err.message);

      setLoading("");

    }
  };

  useEffect(() => {
    getproducts();
  }, []);

  // FILTER PRODUCTS
  const filtered_products =
    products.filter(
      (item) =>
        item.product_name
          .toLowerCase()
          .includes(
            search.toLowerCase()
          ) ||

        item.product_description
          .toLowerCase()
          .includes(
            search.toLowerCase()
          )
    );

  // AUTO SCROLL CHAT
  useEffect(() => {

    if (chatBottomRef.current) {

      chatBottomRef.current.scrollIntoView({
        behavior: "smooth"
      });

    }

  }, [chatMessages]);

  // TOAST
  const showToast = (msg) => {

    setToast(msg);

    setTimeout(() => {
      setToast(null);
    }, 3000);

  };

  // SEND CHAT
  const sendChatMessage = () => {

    if (
      !chatInput.trim() ||
      chatLoading
    )
      return;

    const userText =
      chatInput.toLowerCase();

    setChatMessages((prev) => [
      ...prev,
      {
        role: "user",
        text: chatInput
      }
    ]);

    setChatInput("");

    setChatLoading(true);

    const match =
      chatAnswers.find((item) =>
        item.keywords.some(
          (keyword) =>
            userText.includes(keyword)
        )
      );

    setTimeout(() => {

      setChatMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: match
            ? match.answer
            : "👶 Please contact Tiny Treasures support on 0725140962 for more help."
        }
      ]);

      setChatLoading(false);

    }, 800);
  };

  return (

    <div className="container-fluid">

      {/* TOAST */}
      {toast && (

        <div
          style={{
            position: "fixed",
            top: "20px",
            right: "20px",
            background: "black",
            color: "#fff",
            padding: "10px 20px",
            borderRadius: "5px",
            zIndex: 9999
          }}
        >
          {toast}
        </div>

      )}

      {/* CAROUSEL */}
      <Carousel />

      {/* SEARCH */}
      <div className="row justify-content-center mt-4">

        <input
          type="search"
          className="form-control w-50"
          placeholder="Search products..."
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
        />

      </div>

      {/* HEADINGS */}
      <h2 className="text-center text-primary mt-4">
        Available Products
      </h2>

      <h4 className="text-warning text-center">
        {loading}
      </h4>

      <h4 className="text-danger text-center">
        {error}
      </h4>

      {/* PRODUCTS */}
      <div className="row mt-4">

        {filtered_products
          .slice(0, visibleCount)
          .map((singleproduct) => (

            <div
              className="col-md-3 mb-4"
              key={singleproduct.id}
            >

              <div className="card h-100 shadow">

                <img
                  src={
                    imagepath +
                    singleproduct.product_photo
                  }
                  alt={
                    singleproduct.product_name
                  }
                  style={{
                    height: "250px",
                    objectFit: "contain"
                  }}
                />

                <div className="card-body">

                  <h5 className="text-info">
                    {
                      singleproduct.product_name
                    }
                  </h5>

                  <p>
                    {
                      singleproduct.product_description
                    }
                  </p>

                  <b className="text-warning">
                    Ksh{" "}
                    {
                      singleproduct.product_cost
                    }
                  </b>

                  <button
                    className="btn btn-success w-100 mt-3"
                    onClick={() =>
                      navigate("/makepayment",
                        {
                          state: { singleproduct }
                        }
                      )
                    }
                  >
                    Purchase Now
                  </button>

                </div>
              </div>
            </div>
          ))}
      </div>

      {/* LOAD MORE */}
      {visibleCount <
        filtered_products.length && (

        <div className="text-center mb-4">

          <button
            className="btn btn-primary"
            onClick={() =>
              setVisibleCount(
                visibleCount + 8
              )
            }
          >
            Load More
          </button>

        </div>

      )}

      {/* CHAT BUTTON */}
      <button
        onClick={() =>
          setChatOpen(!chatOpen)
        }
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          borderRadius: "50%",
          width: "60px",
          height: "60px",
          border: "none",
          background: "orange",
          color: "#fff",
          fontSize: "24px"
        }}
      >
        💬
      </button>

      {/* CHAT BOX */}
      {chatOpen && (

        <div
          style={{
            position: "fixed",
            bottom: "90px",
            right: "20px",
            width: "320px",
            height: "420px",
            background: "#fff",
            borderRadius: "10px",
            boxShadow:
              "0 0 20px rgba(0,0,0,0.3)",
            display: "flex",
            flexDirection: "column"
          }}
        >

          <div
            style={{
              padding: "10px",
              background: "orange",
              color: "#fff"
            }}
          >
            👶 Tiny Treasures Assistant
          </div>

          <div
            style={{
              flex: 1,
              overflowY: "auto",
              padding: "10px"
            }}
          >

            {chatMessages.map(
              (msg, index) => (

                <div
                  key={index}
                  style={{
                    textAlign:
                      msg.role === "user"
                        ? "right"
                        : "left",

                    marginBottom: "10px"
                  }}
                >
                  {msg.text}
                </div>

              )
            )}

            <div ref={chatBottomRef}></div>

          </div>

          <div
            style={{
              display: "flex",
              padding: "10px"
            }}
          >

            <input
              type="text"
              className="form-control"
              value={chatInput}
              onChange={(e) =>
                setChatInput(
                  e.target.value
                )
              }
              onKeyDown={(e) =>
                e.key === "Enter" &&
                sendChatMessage()
              }
            />

            <button
              className="btn btn-warning ms-2"
              onClick={
                sendChatMessage
              }
            >
              Send
            </button>

          </div>

        </div>

      )}

    </div>
  );
};

export default Getproducts;