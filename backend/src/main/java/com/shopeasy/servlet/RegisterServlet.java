
package com.shopeasy.servlet;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.PrintWriter;

import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import org.json.JSONObject;

import com.shopeasy.dao.UserDAO;
import com.shopeasy.model.User;

@WebServlet("/api/users/register")
public class RegisterServlet extends HttpServlet {

    protected void doPost(HttpServletRequest request,
                          HttpServletResponse response)
                          throws IOException {

        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");

        PrintWriter out = response.getWriter();

        StringBuilder jsonData = new StringBuilder();
        String line;

        BufferedReader reader = request.getReader();

        while ((line = reader.readLine()) != null) {
            jsonData.append(line);
        }

        try {
            JSONObject json = new JSONObject(jsonData.toString());

            String name = json.optString("name", "").trim();
            String email = json.optString("email", "").trim();
            String password = json.optString("password", "");

            if (name.isEmpty() || email.isEmpty() || password.isEmpty()) {
                response.setStatus(400);
                out.print("{\"message\":\"All fields are required\"}");
                return;
            }

            User user = new User();
            user.setName(name);
            user.setEmail(email);
            user.setPassword(password);
            user.setRole("USER");

            UserDAO dao = new UserDAO();

            if (dao.registerUser(user)) {
                response.setStatus(201);
                out.print("{\"message\":\"Registration successful\"}");
            } else {
                response.setStatus(400);
                out.print("{\"message\":\"Registration failed. Email may already exist.\"}");
            }

        } catch (Exception e) {
            response.setStatus(400);
            out.print("{\"message\":\"Invalid JSON or registration error\"}");
            e.printStackTrace();
        }
    }
}
