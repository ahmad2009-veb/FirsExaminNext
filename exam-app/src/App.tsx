"use client";

import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Button, Modal } from "antd";
import "swiper/css";
import {
  useAddIMGMutation,
  useAddUserMutation,
  useCheckedStatusMutation,
  useDeleteIMGMutation,
  useDeleteUserMutation,
  useEditUserMutation,
  useGetByIdQuery,
  useGetUsersQuery,
} from "./api/todo";
import type { IData, IImage } from "./api/todo.type";
import "./App.css";
import { useForm } from "react-hook-form";
import { Check, Cog, ImageOff, Info, Trash } from "lucide-react";
const App = () => {
  const { data } = useGetUsersQuery(null);

  const { register, handleSubmit, setValue, reset } = useForm();

  const [forAdd] = useAddUserMutation();

  const [foredit] = useEditUserMutation();

  const [idx, setidx] = useState(null);
  const [imgid, setimgid] = useState(null);

  const [forDelete] = useDeleteUserMutation();

  const [forIMG] = useAddIMGMutation();

  const [forDeleteIMG] = useDeleteIMGMutation();

  const [forcheckedstatus] = useCheckedStatusMutation();

  const [addmodal, setaddmodal] = useState(false);

  const { data: dataByid } = useGetByIdQuery(idx, { skip: !idx });
  console.log(idx);

  const [isModalOpen, setIsModalOpen] = useState(false);

  const onSubmit = (e) => {
    const formdata = new FormData();
    for (const key in e) {
      formdata.append(key, e[key]);
    }
    if (!idx) {
      forAdd(formdata);
      reset();
      setaddmodal(false);
    } else {
      foredit({ id: idx, ...e });
      reset();
      setaddmodal(false);
    }
  };

  const handleChangeSubmit = (e) => {
    setValue("images", e.target.files[0]);
  };

  const handleEditFunc = (e) => {
    setValue("name", e.name);
    setValue("description", e.description);
    setidx(e.id);
    setaddmodal(true);
  };

  function AddIMG(e, id) {
    e.preventDefault();
    const formdata = new FormData();
    const file = e.target["addimg"].files;
    for (let i = 0; i < file.length; i++) {
      formdata.append("Images", file[i]);
    }
    forIMG({ form: formdata, id });
    e.target.reset();
  }

  const showModal = (id) => {
    setIsModalOpen(true);
    setidx(id);
  };

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const handleCancelw = () => {
    setaddmodal(false);
  };

  return (
    <div className="user-management-container">
      <div className="header-section">
        <h1 className="page-title">User Management</h1>
        <Button className="add-user-btn" onClick={() => setaddmodal(true)}>
          Add User
        </Button>
      </div>

      <Modal
        title="Basic Modal"
        closable={{ "aria-label": "Custom Close Button" }}
        open={addmodal}
        onOk={handleSubmit(onSubmit)}
        onCancel={handleCancelw}
        className="user-modal"
      >
        <form onSubmit={handleSubmit(onSubmit)} className="user-form">
          <input
            {...register("name")}
            type="text"
            placeholder="Name"
            className="form-input"
          />
          <input
            {...register("description")}
            type="text"
            placeholder="Description"
            className="form-input"
          />
          {!idx ? (
            <input
              onChange={handleChangeSubmit}
              type="file"
              className="file-input"
            />
          ) : (
            <input type="hidden" />
          )}
          <button type="submit" className="submit-btn">
            {idx ? "Save" : "Add"}
          </button>
        </form>
      </Modal>

      <Modal
        title="Basic Modal"
        closable={{ "aria-label": "Custom Close Button" }}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
        className="detail-modal"
      >
        {dataByid ? (
          <div className="detail-view">
            <div className="detail-item">
              <p className="detail-label">Name:</p>
              <span className="detail-value">{dataByid.data.name}</span>
            </div>
            <div className="detail-item">
              <p className="detail-label">Description:</p>
              <span className="detail-value">{dataByid.data.description}</span>
            </div>
            <div className="swiper-wrapper-container">
              <Swiper className="detail-swiper">
                {dataByid.data?.images.map((i) => {
                  return (
                    <SwiperSlide key={i.id}>
                      <div className="detail-image-wrapper">
                        <img
                          src={`https://to-dos-api.softclub.tj/images/${i.imageName}`}
                          alt={dataByid.data.name}
                          className="detail-image"
                        />
                      </div>
                    </SwiperSlide>
                  );
                })}
              </Swiper>
            </div>
          </div>
        ) : (
          <p className="loading-text">Loading...</p>
        )}
      </Modal>

      <div className="cards-grid">
        {data?.data.map((elem: IData) => {
          return (
            <div key={elem.id} className="user-card">
              <div className="card-image-section">
                <Swiper className="card-swiper">
                  {elem.images.map((i: IImage) => {
                    return (
                      <SwiperSlide key={i.id}>
                        <div className="card-image-wrapper">
                          <img
                            onClick={() => setimgid(i.id)}
                            className="card-image"
                            src={`https://to-dos-api.softclub.tj/images/${i.imageName}`}
                            alt={elem.name}
                          />
                        </div>
                      </SwiperSlide>
                    );
                  })}
                </Swiper>
              </div>
              <div className="card-content">
                <h1 className="card-title">{elem.name}</h1>
                <h3 className="card-description">{elem.description}</h3>
                <p
                  className={`status-badge ${
                    elem.isCompleted ? "status-active" : "status-inactive"
                  }`}
                >
                  {elem.isCompleted ? "Active" : "Inactive"}
                </p>
                <div className="action-buttons">
                  <button
                    onClick={() => forDelete(elem.id)}
                    className="action-btn btn-delete"
                  >
                    <Trash size={18} />
                  </button>
                  <button
                    onClick={() => handleEditFunc(elem)}
                    className="action-btn btn-edit"
                  >
                    <Cog size={18} />
                  </button>
                  <button
                    onClick={() => {
                      if (imgid) {
                        forDeleteIMG(imgid);
                      } else {
                        alert("Choose your Image For Delete ");
                      }
                    }}
                    className="action-btn btn-image-off"
                  >
                    <ImageOff size={18} />
                  </button>
                  <button
                    onClick={() => forcheckedstatus(elem.id)}
                    className="action-btn btn-check"
                  >
                    <Check size={18} />
                  </button>
                  <button
                    onClick={() => showModal(elem.id)}
                    className="action-btn btn-info"
                  >
                    <Info size={18} />
                  </button>
                </div>
                <div className="image-upload-section">
                  <form
                    onSubmit={(e) => AddIMG(e, elem.id)}
                    className="upload-form"
                  >
                    <input name="addimg" type="file" className="upload-input" />
                    <button type="submit" className="upload-btn">
                      Add IMG
                    </button>
                  </form>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default App;
