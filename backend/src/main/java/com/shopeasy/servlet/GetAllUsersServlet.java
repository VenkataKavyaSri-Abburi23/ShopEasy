
package com.shopeasy.servlet;

import java.io.IOException;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;

import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import org.json.JSONArray;
import org.json.JSONObject;

import com.shopeasy.db.DBConnection;

@WebServlet("/api/users")
public class GetAllUsersServlet extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest request,
                         HttpServletResponse response)
                         throws IOException {
    	System.out.println("GetAllUsersServlet is running!");
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");

        JSONArray users = new JSONArray();

        String sql = "SELECT id, name, email, role FROM users";

        try (Connection con = DBConnection.getConnection();
             PreparedStatement ps = con.prepareStatement(sql);
             ResultSet rs = ps.executeQuery()) {

            while (rs.next()) {

                JSONObject user = new JSONObject();

                user.put("id", rs.getLong("id"));
                user.put("name", rs.getString("name"));
                user.put("email", rs.getString("email"));
                user.put("role", rs.getString("role"));

                users.put(user);
            }

            response.setStatus(HttpServletResponse.SC_OK);
            response.getWriter().print(users.toString());

        } catch (Exception e) {

            e.printStackTrace();

            response.setStatus(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);

            response.getWriter().print(
                "{\"message\":\"Error retrieving users\"}"
            );
        }
    }
}
