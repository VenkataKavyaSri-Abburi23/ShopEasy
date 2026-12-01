
package com.shopeasy.servlet;

import java.io.BufferedReader;
import java.io.IOException;
import java.util.List;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;

import org.json.JSONObject;
import org.json.JSONArray;

import com.shopeasy.dao.ProductDAO;
import com.shopeasy.model.Product;

@WebServlet("/api/products/*")
public class ProductServlet extends HttpServlet {

    private ProductDAO dao = new ProductDAO();

    @Override
    public void init() throws ServletException {
        System.out.println("ProductServlet Loaded Successfully!");
    }

    private JSONObject readJSON(HttpServletRequest request)
            throws IOException {

        StringBuilder data = new StringBuilder();
        String line;

        BufferedReader reader = request.getReader();

        while ((line = reader.readLine()) != null) {
            data.append(line);
        }

        return new JSONObject(data.toString());
    }

    private boolean isAdmin(HttpServletRequest request,
                            HttpServletResponse response)
                            throws IOException {

        HttpSession session = request.getSession(false);

        if (session == null ||
                !"ADMIN".equals(session.getAttribute("role"))) {

            response.setStatus(403);
            response.getWriter().print(
                "{\"message\":\"Access denied. ADMIN only.\"}"
            );

            return false;
        }

        return true;
    }

    private Product createProduct(JSONObject json) {

        Product p = new Product();

        p.setProductName(
            json.optString("productName", "").trim()
        );

        p.setCategory(json.optString("category", ""));
        p.setPrice(json.optDouble("price", 0));
        p.setQuantity(json.optInt("quantity", -1));

        return p;
    }

    // ADD PRODUCT
    @Override
    protected void doPost(HttpServletRequest request,
                          HttpServletResponse response)
                          throws IOException {

        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");

        if (!isAdmin(request, response)) {
            return;
        }

        try {

            Product p = createProduct(readJSON(request));

            if (p.getProductName().isEmpty()
                    || p.getPrice() <= 0
                    || p.getQuantity() < 0) {

                response.setStatus(400);
                response.getWriter().print(
                    "{\"message\":\"Invalid product details\"}"
                );

                return;
            }

            dao.addProduct(p);

            response.setStatus(201);
            response.getWriter().print(
                "{\"message\":\"Product added successfully\"}"
            );

        } catch (Exception e) {

            e.printStackTrace();

            response.setStatus(500);
            response.getWriter().print(
                "{\"message\":\"Error adding product\"}"
            );
        }
    }

    // GET ALL PRODUCTS OR GET PRODUCT BY ID
    @Override
    protected void doGet(HttpServletRequest request,
                         HttpServletResponse response)
                         throws IOException {

        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");

        try {

            String path = request.getPathInfo();

            if (path == null || path.equals("/")) {

                List<Product> products = dao.getAllProducts();

                JSONArray array = new JSONArray();

                for (Product p : products) {
                    array.put(productJSON(p));
                }

                response.getWriter().print(array.toString());

            } else {

                long id = Long.parseLong(path.substring(1));

                Product p = dao.getProductById(id);

                if (p == null) {

                    response.setStatus(404);
                    response.getWriter().print(
                        "{\"message\":\"Product not found\"}"
                    );

                } else {

                    response.getWriter().print(
                        productJSON(p).toString()
                    );
                }
            }

        } catch (NumberFormatException e) {

            response.setStatus(400);
            response.getWriter().print(
                "{\"message\":\"Invalid product ID\"}"
            );

        } catch (Exception e) {

            e.printStackTrace();

            response.setStatus(500);
            response.getWriter().print(
                "{\"message\":\"Error retrieving products\"}"
            );
        }
    }

    // UPDATE PRODUCT
    @Override
    protected void doPut(HttpServletRequest request,
                         HttpServletResponse response)
                         throws IOException {

        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");

        if (!isAdmin(request, response)) {
            return;
        }

        try {

            String path = request.getPathInfo();

            if (path == null || path.equals("/")) {

                response.setStatus(400);
                response.getWriter().print(
                    "{\"message\":\"Product ID required\"}"
                );

                return;
            }

            long id = Long.parseLong(path.substring(1));

            Product p = createProduct(readJSON(request));
            p.setId(id);

            if (p.getProductName().isEmpty()
                    || p.getPrice() <= 0
                    || p.getQuantity() < 0) {

                response.setStatus(400);
                response.getWriter().print(
                    "{\"message\":\"Invalid product details\"}"
                );

                return;
            }

            if (dao.updateProduct(p)) {

                response.getWriter().print(
                    "{\"message\":\"Product updated successfully\"}"
                );

            } else {

                response.setStatus(404);
                response.getWriter().print(
                    "{\"message\":\"Product not found\"}"
                );
            }

        } catch (NumberFormatException e) {

            response.setStatus(400);
            response.getWriter().print(
                "{\"message\":\"Invalid product ID\"}"
            );

        } catch (Exception e) {

            e.printStackTrace();

            response.setStatus(500);
            response.getWriter().print(
                "{\"message\":\"Error updating product\"}"
            );
        }
    }

    // DELETE PRODUCT
    @Override
    protected void doDelete(HttpServletRequest request,
                            HttpServletResponse response)
                            throws IOException {

        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");

        if (!isAdmin(request, response)) {
            return;
        }

        try {

            String path = request.getPathInfo();

            if (path == null || path.equals("/")) {

                response.setStatus(400);
                response.getWriter().print(
                    "{\"message\":\"Product ID required\"}"
                );

                return;
            }

            long id = Long.parseLong(path.substring(1));

            if (dao.deleteProduct(id)) {

                response.getWriter().print(
                    "{\"message\":\"Product deleted successfully\"}"
                );

            } else {

                response.setStatus(404);
                response.getWriter().print(
                    "{\"message\":\"Product not found\"}"
                );
            }

        } catch (NumberFormatException e) {

            response.setStatus(400);
            response.getWriter().print(
                "{\"message\":\"Invalid product ID\"}"
            );

        } catch (Exception e) {

            e.printStackTrace();

            response.setStatus(500);
            response.getWriter().print(
                "{\"message\":\"Error deleting product\"}"
            );
        }
    }

    // CONVERT PRODUCT INTO JSON
    private JSONObject productJSON(Product p) {

        JSONObject json = new JSONObject();

        json.put("id", p.getId());
        json.put("productName", p.getProductName());
        json.put("category", p.getCategory());
        json.put("price", p.getPrice());
        json.put("quantity", p.getQuantity());

        return json;
    }
}
