
package com.shopeasy.servlet;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.PrintWriter;

import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;

import org.json.JSONObject;

import com.shopeasy.dao.UserDAO;
import com.shopeasy.model.User;

@WebServlet("/api/users/login")
public class LoginServlet extends HttpServlet {

    protected void doPost(HttpServletRequest request,
                          HttpServletResponse response)
                          throws IOException {

        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");

        PrintWriter out = response.getWriter();

        StringBuilder data = new StringBuilder();
        String line;

        BufferedReader reader = request.getReader();

        while ((line = reader.readLine()) != null) {
            data.append(line);
        }

        try {
            JSONObject json = new JSONObject(data.toString());

            String email = json.optString("email", "").trim();
            String password = json.optString("password", "");

            if (email.isEmpty() || password.isEmpty()) {
                response.setStatus(400);
                out.print("{\"message\":\"Email and password are required\"}");
                return;
            }

            UserDAO dao = new UserDAO();
            User user = dao.loginUser(email, password);

            if (user != null) {

                HttpSession session = request.getSession();
                session.setAttribute("userId", user.getId());
                session.setAttribute("role", user.getRole());

                JSONObject result = new JSONObject();
                result.put("message", "Login successful");
                result.put("id", user.getId());
                result.put("name", user.getName());
                result.put("email", user.getEmail());
                result.put("role", user.getRole());

                response.setStatus(200);
                out.print(result.toString());

            } else {
                response.setStatus(401);
                out.print("{\"message\":\"Invalid email or password\"}");
            }

        } catch (Exception e) {
            e.printStackTrace();
            response.setStatus(400);
            out.print("{\"message\":\"Invalid JSON or login error\"}");
        }
    }
}
