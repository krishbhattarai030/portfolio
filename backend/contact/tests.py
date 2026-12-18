import json

from django.core.cache import cache
from django.test import Client, TestCase
from django.urls import reverse

from .models import Message


class ContactApiTests(TestCase):
    def setUp(self):
        cache.clear()
        self.client = Client(enforce_csrf_checks=True)
        self.token = self.client.get(reverse("csrf-token")).json()["csrfToken"]

    def submit(self, data, token=None):
        headers = {"HTTP_X_CSRFTOKEN": token} if token else {}
        return self.client.post(
            reverse("create-message"),
            data=json.dumps(data),
            content_type="application/json",
            **headers,
        )

    def test_portfolio_is_public(self):
        response = self.client.get(reverse("portfolio"))
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["name"], "Krish Bhattarai")

    def test_contact_requires_csrf(self):
        response = self.submit({"name": "Visitor", "email": "visitor@example.com", "message": "A test message."})
        self.assertEqual(response.status_code, 403)
        self.assertEqual(Message.objects.count(), 0)

    def test_valid_message_is_saved(self):
        response = self.submit(
            {"name": "Visitor", "email": "visitor@example.com", "message": "A test message."},
            self.token,
        )
        self.assertEqual(response.status_code, 201)
        self.assertEqual(Message.objects.count(), 1)

    def test_invalid_message_is_rejected(self):
        response = self.submit({"name": "A", "email": "bad", "message": "Hi"}, self.token)
        self.assertEqual(response.status_code, 400)
        self.assertEqual(Message.objects.count(), 0)

    def test_messages_are_not_publicly_listed(self):
        self.assertEqual(self.client.get(reverse("create-message")).status_code, 405)
