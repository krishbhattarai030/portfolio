from django import forms


class MessageForm(forms.ModelForm):
    message = forms.CharField(min_length=10, max_length=5000)

    class Meta:
        from .models import Message

        model = Message
        fields = ["name", "email", "message"]
