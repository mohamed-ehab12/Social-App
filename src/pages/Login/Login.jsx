import React, { useContext, useState } from "react";
import { Alert, Button, Checkbox, Label, TextInput } from "flowbite-react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { RotatingLines } from "react-loader-spinner";
import { useNavigate } from "react-router-dom";
import { Authcontext } from "../../context/AuthContext";

export default function Login() {
  const [responseMsg, setResponseMsg] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { settoken } = useContext(Authcontext);

  const { register, handleSubmit, formState } = useForm({
    mode: "onSubmit",
    reValidateMode: "onChange",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function sendData(values) {
    setLoading(true);

    try {
      const { data } = await axios.post(
        "https://route-posts.routemisr.com/users/signin",
        values
      );

      console.log("API Response:", data);
      console.log("Token:", data.data.token);

      if (data.success) {
        setResponseMsg({
          type: "success",
          text: data.message,
        });

        settoken(data.data.token);

        setTimeout(() => {
          navigate("/");
        }, 1000);
      } else {
        setResponseMsg({
          type: "failure",
          text: data.message,
        });
      }
    } catch (err) {
      console.log(err.response?.data);

      setResponseMsg({
        type: "failure",
        text: err.response?.data?.message || "Something went wrong",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit(sendData)}
      className="flex w-full md:w-[75%] mx-auto p-4 bg-gray-600 flex-col gap-4"
    >
      <div>
        <Label htmlFor="email1">Your Email</Label>
        <TextInput
          {...register("email")}
          id="email1"
          type="email"
          placeholder="name@flowbite.com"
        />
      </div>

      <div>
        <Label htmlFor="password1">Your Password</Label>
        <TextInput
          {...register("password")}
          id="password1"
          type="password"
        />
      </div>

      {responseMsg && (
        <Alert color={responseMsg.type}>{responseMsg.text}</Alert>
      )}

      <div className="flex items-center gap-2">
        <Checkbox id="remember" />
        <Label htmlFor="remember">Remember me</Label>
      </div>

      <Button type="submit">
        {loading ? (
          <RotatingLines
            visible={true}
            height="40"
            width="40"
            color="#09c"
            strokeWidth="5"
            animationDuration="0.75"
          />
        ) : (
          "Submit"
        )}
      </Button>
    </form>
  );
}